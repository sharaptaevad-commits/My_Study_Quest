import { z } from 'zod';

// Shared, server-only LLM client. Every course-building call goes through this so
// the API key never leaves the process. It always asks for a strict JSON object,
// parses the response with a zod schema, and retries once if the first response
// is not valid JSON or fails validation.

const JSON_OBJECT = { type: 'json_object' };

function assertConfigured() {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) {
    throw Object.assign(new Error('The course generation service is not configured.'), {
      code: 'LLM_NOT_CONFIGURED',
      status: 503,
    });
  }
}

function extractContent(payload) {
  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) {
    throw new Error('The AI response did not contain JSON content.');
  }
  return content;
}

async function requestJson(system, user, model) {
  const apiKey = process.env.LLM_API_KEY;
  const baseUrl = (process.env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model || process.env.LLM_MODEL || 'gpt-4o-mini',
      temperature: 0.2,
      response_format: JSON_OBJECT,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw Object.assign(
      new Error(`Course generation service failed (${response.status}): ${detail.slice(0, 300)}`),
      { code: 'LLM_REQUEST_FAILED', status: 502 },
    );
  }
  const payload = await response.json().catch(() => ({}));
  return extractContent(payload);
}

/**
 * Call the LLM and parse the response with `schema`, retrying once when the
 * first response is malformed or fails validation. Returns the parsed object.
 */
export async function chatJson(system, user, schema, options = {}) {
  assertConfigured();
  const model = options.model;
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    let content;
    try {
      content = await requestJson(system, user, model);
    } catch (error) {
      // Network/config errors are not worth retrying.
      if (error.code === 'LLM_NOT_CONFIGURED' || error.code === 'LLM_REQUEST_FAILED') throw error;
      lastError = error;
      continue;
    }
    try {
      let cleaned = content.trim();
      cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
      const firstBrace = cleaned.indexOf('{');
      const lastBrace = cleaned.lastIndexOf('}');
      if (firstBrace >= 0 && lastBrace > firstBrace) cleaned = cleaned.slice(firstBrace, lastBrace + 1);
      const parsed = JSON.parse(cleaned);
      return schema.parse(parsed);
    } catch (error) {
      lastError = error;
    }
  }
  throw Object.assign(
    new Error(`Could not obtain valid AI output: ${lastError?.message || 'unknown error'}`),
    { code: 'INVALID_LLM_OUTPUT', status: 502 },
  );
}

export const difficultyEnum = z.enum(['easy', 'medium', 'hard']);

export default { chatJson };
