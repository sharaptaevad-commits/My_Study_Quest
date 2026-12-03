import { randomUUID } from 'node:crypto';
import { db } from '../db.js';

const EMBEDDING_URL = `${(process.env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')}/embeddings`;

function safeProviderErrorCode(payload) {
  const code = payload?.error?.code || payload?.error?.type;
  return typeof code === 'string' && /^[a-z0-9_-]{1,80}$/i.test(code) ? code.toLowerCase() : '';
}

export async function embedTexts(input) {
  const texts = input.filter((text) => typeof text === 'string' && text.trim());
  if (!texts.length) return [];
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) {
    throw Object.assign(new Error('Embedding үшін LLM_API_KEY орнатылмаған.'), {
      code: 'EMBEDDING_NOT_CONFIGURED',
      status: 503,
    });
  }
  let response;
  try {
    response = await fetch(EMBEDDING_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.LLM_EMBEDDING_MODEL || 'text-embedding-3-small',
        input: texts,
      }),
    });
  } catch {
    throw Object.assign(new Error('Embedding қызметіне қосылу қатесі.'), {
      code: 'EMBEDDING_CONNECTION_FAILED',
      status: 502,
    });
  }
  if (!response.ok) {
    const providerCode = safeProviderErrorCode(await response.json().catch(() => null));
    if (response.status === 401 || response.status === 403) {
      throw Object.assign(new Error(`Embedding қызметі кілтті қабылдамады (${response.status}).`), {
        code: 'EMBEDDING_AUTH_FAILED',
        status: 502,
      });
    }
    if (response.status === 429) {
      if (['insufficient_quota', 'billing_hard_limit_reached'].includes(providerCode)) {
        throw Object.assign(new Error(`Embedding қызметі 429 қатесі: ${providerCode}.`), {
          code: 'EMBEDDING_INSUFFICIENT_QUOTA',
          status: 502,
        });
      }
      if (providerCode === 'rate_limit_exceeded') {
        throw Object.assign(new Error(`Embedding қызметі 429 қатесі: ${providerCode}.`), {
          code: 'EMBEDDING_RATE_LIMIT',
          status: 502,
        });
      }
      throw Object.assign(new Error('Embedding қызметі 429 қатесін қайтарды.'), {
        code: 'EMBEDDING_RATE_LIMIT_OR_QUOTA',
        status: 502,
      });
    }
    throw Object.assign(new Error(`Embedding қызметі қатесі (${response.status}).`), {
      code: 'EMBEDDING_REQUEST_FAILED',
      status: 502,
    });
  }
  const payload = await response.json();
  const data = payload?.data;
  if (!Array.isArray(data) || data.length !== texts.length || data.some((entry) => !Array.isArray(entry.embedding))) {
    throw Object.assign(new Error('Embedding қызметінен жарамсыз жауап келді.'), {
      code: 'INVALID_EMBEDDING_RESPONSE',
      status: 502,
    });
  }
  return data.map((entry) => entry.embedding);
}

export function insertMaterialChunks(file, chunks, embeddings) {
  if (chunks.length !== embeddings.length) throw new Error('Chunk and embedding counts do not match.');
  const insert = db.prepare(`
    INSERT INTO material_chunks (id, file_id, user_id, chunk_index, content, embedding_json, source_ref, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const now = new Date().toISOString();
  const transaction = db.transaction(() => {
    chunks.forEach((chunk, index) => {
      insert.run(
        randomUUID(),
        file.id,
        file.user_id,
        chunk.index,
        chunk.content,
        JSON.stringify(embeddings[index]),
        JSON.stringify(chunk.sourceRef || null),
        now,
      );
    });
  });
  transaction();
}

function cosineSimilarity(left, right) {
  if (!Array.isArray(left) || left.length !== right.length || !left.length) return -1;
  let dot = 0;
  let leftNorm = 0;
  let rightNorm = 0;
  for (let index = 0; index < left.length; index += 1) {
    dot += left[index] * right[index];
    leftNorm += left[index] * left[index];
    rightNorm += right[index] * right[index];
  }
  if (!leftNorm || !rightNorm) return -1;
  return dot / (Math.sqrt(leftNorm) * Math.sqrt(rightNorm));
}

export async function searchMaterialChunks(userId, query, limit = 8, options = {}) {
  const [results] = await searchMaterialForQueries(userId, [query], limit, options);
  return results;
}

export async function searchMaterialForQueries(userId, queries, limit = 8, options = {}) {
  const filters = ['c.user_id = ?', "f.status = 'ready'"];
  const params = [userId];
  if (options.courseId) {
    filters.push('f.course_id = ?');
    params.push(options.courseId);
  }
  if (options.topicId) {
    filters.push('(f.topic_id = ? OR f.topic_id IS NULL)');
    params.push(options.topicId);
  }
  const rows = db.prepare(`
    SELECT c.id, c.file_id, c.chunk_index, c.content, c.embedding_json, c.source_ref, f.name
    FROM material_chunks c
    JOIN material_files f ON f.id = c.file_id
    WHERE ${filters.join(' AND ')}
  `).all(...params);
  if (!rows.length) return queries.map(() => []);
  const queryEmbeddings = await embedTexts(queries);
  const candidates = rows.map((row) => ({
      id: row.id,
      fileId: row.file_id,
      fileName: row.name,
      chunkIndex: row.chunk_index,
      content: row.content,
      source: row.source_ref ? JSON.parse(row.source_ref) : null,
      embedding: JSON.parse(row.embedding_json || '[]'),
    }));
  return queryEmbeddings.map((queryEmbedding) => candidates
    .map((candidate) => ({
      id: candidate.id,
      fileId: candidate.fileId,
      fileName: candidate.fileName,
      chunkIndex: candidate.chunkIndex,
      content: candidate.content,
      source: candidate.source,
      score: cosineSimilarity(candidate.embedding, queryEmbedding),
    }))
    .sort((left, right) => right.score - left.score)
    .slice(0, Math.max(1, Math.min(10, limit))));
}
