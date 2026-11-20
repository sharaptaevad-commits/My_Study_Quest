import { z } from 'zod';
import { chatJson, difficultyEnum } from './llm.js';

// Stage 2 mission shape. Every quiz question and flashcard must cite a source
// page and a short source quote (< 20 words) taken from the document, so a
// teacher (and the verifier) can see exactly where the content came from.

const shortQuote = z.string().trim().max(240).superRefine((value, ctx) => {
  if (!value) return;
  const words = value.match(/\S+/g) || [];
  if (words.length > 20) ctx.addIssue({ code: 'custom', message: 'sourceQuote must be under 20 words' });
});

export const sourceCitationSchema = z.object({
  sourcePage: z.number().int().min(1).max(100000).nullable(),
  sourceQuote: shortQuote.min(1).optional(),
}).partial();

export const flashcardSchema = z.object({
  front: z.string().trim().min(2).max(300),
  back: z.string().trim().min(2).max(800),
  sourcePage: z.number().int().min(1).max(100000).nullable().optional(),
  sourceQuote: shortQuote.nullable().optional(),
});

export const quizQuestionSchema = z.object({
  question: z.string().trim().min(5).max(500),
  options: z.array(z.string().trim().min(1).max(300)).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string().trim().min(2).max(1000),
  sourcePage: z.number().int().min(1).max(100000).nullable().optional(),
  sourceQuote: shortQuote.nullable().optional(),
});

export const taskSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(5).max(500),
});

export const missionSchema = z.object({
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(20).max(2000),
  difficulty: difficultyEnum,
  flashcards: z.array(flashcardSchema).min(1).max(12),
  quiz: z.array(quizQuestionSchema).length(5),
  tasks: z.array(taskSchema).min(2).max(3),
}).strict();

export function parseMissionJson(content) {
  return missionSchema.parse(typeof content === 'string' ? JSON.parse(content) : content);
}

function citationRules(topic) {
  const pages = (topic.sourcePages || []).join(', ');
  return `Cite the document for every item: each quiz question and each flashcard must include "sourcePage" (a page number from the supplied source pages: ${pages || 'the document'}) and a "sourceQuote" — a short quote of under 20 words copied verbatim from the supplied source text that directly supports it. Do not invent citations or quotes. If a question cannot be grounded in the source, still produce five questions, but keep the sourceQuote accurate to the text.`;
}

async function requestMission(topic, options = {}) {
  const sourcePages = (topic.sourcePages || []).join(', ');
  const keyConcepts = (topic.keyConcepts || []).join('; ');
  const definitions = (topic.definitions || []).join('; ');
  const system = [
    `Create a learning mission using ONLY the supplied source text. Do not use prior knowledge or invent facts. Write every field in the same language as the source text.`,
    `Return exactly one JSON object with keys: title, summary, difficulty (easy|medium|hard), flashcards (front/back), quiz (exactly 5 items, each with question, exactly 4 options, correctIndex 0-3, explanation, sourcePage, sourceQuote), and tasks (2-3 items with title and description).`,
    citationRules(topic),
    options.generatedFromTitle
      ? 'The source contains only a syllabus topic title, not lesson content. Do not state factual claims about the subject. Make tasks generic study/practice assignments based only on the title.'
      : `Suggested difficulty: ${topic.difficulty || 'medium'}. Emphasise these key concepts where they appear in the source: ${keyConcepts || 'n/a'}. Definitions to respect: ${definitions || 'n/a'}.`,
  ].join(' ');
  const user = `Topic title: ${topic.title}\nTopic summary: ${topic.summary || topic.title}\nSource pages: ${sourcePages || 'whole document'}\n\nSource text:\n${topic.sourceText}`;
  return chatJson(system, user, missionSchema, options);
}

/**
 * Generate one mission for a topic. `topic` carries `sourceText`, `title`,
 * `summary`, `difficulty`, `keyConcepts`, `definitions`, `sourcePages`.
 * Retries once on invalid output (handled by chatJson).
 */
export async function generateMission(topic, options = {}) {
  return requestMission(topic, options);
}

export default { missionSchema, parseMissionJson, generateMission };
