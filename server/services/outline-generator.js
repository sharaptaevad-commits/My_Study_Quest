import { z } from 'zod';
import { chatJson, difficultyEnum } from './llm.js';

// Stage 1 (Analyze). The document is read page by page and understood first.
// For long documents each chunk is summarized into a partial outline, then the
// partial outlines are merged into a single course outline. The outline is what
// the teacher reviews and edits before any mission content is generated.

export const outlineTopicSchema = z.object({
  id: z.string().trim().min(1).max(80),
  title: z.string().trim().min(2).max(140),
  summary: z.string().trim().min(8).max(800),
  keyConcepts: z.array(z.string().trim().min(1).max(120)).min(0).max(12),
  definitions: z.array(z.string().trim().min(1).max(300)).min(0).max(12),
  difficulty: difficultyEnum,
  sourcePages: z.array(z.number().int().min(1).max(100000)).min(1).max(50),
}).strict();

export const outlineSchema = z.object({
  title: z.string().trim().min(2).max(140),
  language: z.string().trim().min(1).max(30),
  topics: z.array(outlineTopicSchema).min(1).max(60),
}).strict();

export function parseOutlineJson(content) {
  return outlineSchema.parse(typeof content === 'string' ? JSON.parse(content) : content);
}

const OUTLINE_SYSTEM = [
  'You analyze an academic document and produce a structured course outline. Use ONLY the supplied text — do not add facts from prior knowledge.',
  'Write every field in the same language as the document text.',
  'Return exactly one JSON object with keys: title (course title), language (BCP-47 or short code of the document language), and topics.',
  'Each topic has: id (short unique slug), title, summary (1-2 sentences), keyConcepts (0-12 short strings), definitions (0-12 short "term: meaning" strings from the text), difficulty (easy|medium|hard), sourcePages (array of 1-based page numbers this topic comes from).',
  'Assign every topic to the page(s) where its content actually appears. Topics must cover the document in reading order.',
].join(' ');

// Split the document pages into chunks of roughly `chars` characters, preserving
// page numbers so source pages can be attributed per topic.
export function chunkPages(pages, chars = 9000) {
  const limit = Math.max(50, Number.parseInt(chars, 10) || 9000);
  const chunks = [];
  let current = [];
  let currentChars = 0;
  for (const page of pages) {
    const text = String(page.text || '');
    if (current.length && currentChars + text.length > limit) {
      chunks.push({ pages: current });
      current = [];
      currentChars = 0;
    }
    current.push(page);
    currentChars += text.length;
  }
  if (current.length) chunks.push({ pages: current });
  return chunks;
}

function pageRangeText(chunk) {
  return chunk.pages.map((page) => `--- Page ${page.number} ---\n${page.text}`).join('\n\n');
}

async function summarizeChunk(chunk, index) {
  const user = `This is part ${index + 1}. Below are consecutive pages of the document.\n\n${pageRangeText(chunk)}`;
  // A chunk-level outline is just the same shape (no need to reuse `outlineSchema`
  // id constraints across chunks; ids are re-minted at merge).
  return chatJson(OUTLINE_SYSTEM, user, outlineSchema);
}

// Combine several partial outlines into one. The LLM deduplicates overlapping
// topics, keeps reading order, and reassigns source pages.
export async function mergeOutlines(fragments) {
  const payload = fragments.map((fragment, index) => ({
    part: index + 1,
    title: fragment.title,
    language: fragment.language,
    topics: fragment.topics,
  }));
  const system = [
    OUTLINE_SYSTEM,
    'You are given the partial outlines of consecutive parts of one document. Merge them into a single course outline: remove duplicate or near-duplicate topics, keep reading order, combine key concepts and definitions, and keep accurate sourcePages for each topic.',
  ].join(' ');
  return chatJson(system, JSON.stringify(payload, null, 2), outlineSchema);
}

/**
 * Analyze a document (array of { number, text } pages) into a structured
 * outline. Short documents are summarized in one pass; long documents are
 * summarized chunk by chunk, then merged.
 */
export async function analyzeOutline(pages, options = {}) {
  if (!Array.isArray(pages) || pages.length === 0) {
    throw Object.assign(new Error('The document has no readable pages.'), { code: 'DOCUMENT_NO_TEXT', status: 422 });
  }
  const chunks = chunkPages(pages, options.chunkChars);
  if (chunks.length === 1) {
    return summarizeChunk(chunks[0], 0);
  }
  const fragments = [];
  for (let index = 0; index < chunks.length; index += 1) {
    fragments.push(await summarizeChunk(chunks[index], index));
  }
  return mergeOutlines(fragments);
}

// Merge a topic's source pages back into the document pages, returning the raw
// source text for that topic (used as the mission source and verifier context).
export function buildTopicSource(pages, sourcePages) {
  const wanted = new Set(sourcePages || []);
  const selected = pages.filter((page) => wanted.has(page.number));
  const used = selected.length ? selected : pages;
  return used.map((page) => `--- Page ${page.number} ---\n${page.text}`).join('\n\n');
}

// Pure merge of two outlines without an LLM (fallback / test). Keeps the first
// outline's course title and concatenates topics, de-duplicating by title.
export function mergeOutlinesLocally(first, second) {
  const seen = new Set(first.topics.map((topic) => topic.title.trim().toLowerCase()));
  const topics = [...first.topics];
  for (const topic of second.topics) {
    const key = topic.title.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    topics.push(topic);
  }
  return outlineSchema.parse({ title: first.title, language: first.language, topics });
}

export default { outlineSchema, parseOutlineJson, analyzeOutline, buildTopicSource, chunkPages };
