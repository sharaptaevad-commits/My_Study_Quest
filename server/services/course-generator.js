import { z } from 'zod';

export const missionSchema = z.object({
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(20).max(2000),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  flashcards: z.array(z.object({
    front: z.string().trim().min(2).max(300),
    back: z.string().trim().min(2).max(800),
  })).min(1).max(12),
  quiz: z.array(z.object({
    question: z.string().trim().min(5).max(500),
    options: z.array(z.string().trim().min(1).max(300)).length(4),
    correctIndex: z.number().int().min(0).max(3),
    explanation: z.string().trim().min(2).max(1000),
  })).length(5),
  tasks: z.array(z.object({
    title: z.string().trim().min(2).max(120),
    description: z.string().trim().min(5).max(500),
  })).min(2).max(3),
}).strict();

export function parseMissionJson(content) {
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('The AI response was not valid JSON.');
  }
  return missionSchema.parse(parsed);
}

async function requestMission(sourceText, topicTitle, options = {}) {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) {
    throw Object.assign(new Error('The course generation service is not configured.'), { code: 'LLM_NOT_CONFIGURED', status: 503 });
  }

  const baseUrl = (process.env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL || 'gpt-4o-mini',
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `Create a learning mission using ONLY the supplied source text. Do not use prior knowledge or invent facts. Write every field in the same language as the source text. ${options.generatedFromTitle ? 'The source contains only a syllabus topic title, not lesson content. Do not state factual claims about the subject. Make tasks generic study/practice assignments based only on the title; the interface will label them as AI-generated from the topic title.' : ''} Return exactly one JSON object with keys title, summary, difficulty (easy|medium|hard), flashcards (front/back), quiz (exactly 5 items, each with a question, exactly 4 options, correctIndex 0-3, and explanation), and tasks (2-3 items with title and description).`,
        },
        {
          role: 'user',
          content: `Topic hint: ${topicTitle}\n\nSource text:\n${sourceText}`,
        },
      ],
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw Object.assign(new Error(`Course generation service failed (${response.status}): ${detail.slice(0, 300)}`), { code: 'LLM_REQUEST_FAILED', status: 502 });
  }
  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content;
  if (typeof content !== 'string') throw new Error('The AI response did not contain mission JSON.');
  return content;
}

export async function generateMission(sourceText, topicTitle, options = {}) {
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const content = await requestMission(sourceText, topicTitle, options);
      return parseMissionJson(content);
    } catch (error) {
      lastError = error;
      if (error.code === 'LLM_NOT_CONFIGURED' || error.code === 'LLM_REQUEST_FAILED') throw error;
    }
  }
  throw Object.assign(new Error(`Could not generate a valid mission: ${lastError.message}`), { code: 'INVALID_LLM_OUTPUT', status: 502 });
}
