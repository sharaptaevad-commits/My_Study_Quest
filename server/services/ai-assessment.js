import { z } from 'zod';
import { chatJson } from './llm.js';

export const SYSTEM_PROMPT = `Сен университет және мектеп оқытушыларына арналған тапсырма мен тест құрастыратын тәжірибелі әдіскерсің.

Ережелер:
- Жауапты ТЕК жарамды JSON ретінде қайтар. Түсініктеме, markdown, \`\`\` белгілері болмасын.
- Тіл: {{language}} (әдепкі: қазақша).
- Тек берілген тақырып және ішкі тақырыптар шеңберінде сұра.
- Қиындық: easy=анықтама мен қарапайым қолдану; medium=талдау; hard=бірнеше ұғымды біріктіру және қате табу.
- Дистракторлар сенімді болсын. "Барлығы дұрыс" қолданба.
- Дұрыс жауаптың орны әртүрлі болсын.
- Әр сұраққа explanation жаз.
- Код сұрақтарында синтаксис пен нәтиже нақты тексерілсін.
- Сұрақтар қайталанбауы керек.

Шығыс пішіні тек:
{"questions":[
{"type":"single_choice","subtopic":"...","difficulty":"easy","topic":"...","question":"...","code":null,"options":["...","...","...","..."],"correct":[1],"explanation":"..."},
{"type":"multi_choice","subtopic":"...","difficulty":"medium","topic":"...","question":"...","code":null,"options":["...","...","...","..."],"correct":[0,2],"explanation":"..."},
{"type":"code_output","subtopic":"...","difficulty":"medium","topic":"...","question":"Бағдарлама нені шығарады?","code":"...","options":["...","...","...","..."],"correct":[0],"explanation":"..."},
{"type":"short_answer","subtopic":"...","difficulty":"easy","topic":"...","question":"...","accepted_answers":["..."],"explanation":"..."},
{"type":"practical","subtopic":"...","difficulty":"hard","topic":"...","question":"...","rubric":[{"criterion":"...","points":5}],"max_points":10,"explanation":"..."}
]}`;

const rubricSchema = z.object({ criterion: z.string().trim().min(1), points: z.number().int().min(1) }).strict();
const questionSchema = z.object({
  type: z.enum(['single_choice', 'multi_choice', 'code_output', 'short_answer', 'practical']),
  subtopic: z.string().trim().min(1),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  topic: z.string().trim().min(1),
  question: z.string().trim().min(1),
  code: z.string().nullish(),
  options: z.array(z.string().trim().min(1)).optional(),
  correct: z.array(z.number().int().min(0)).optional(),
  accepted_answers: z.array(z.string().trim().min(1)).optional(),
  rubric: z.array(rubricSchema).optional(),
  max_points: z.number().int().min(1).optional(),
  explanation: z.string().trim().min(1),
}).strict();

export const assessmentSchema = z.object({
  questions: z.array(questionSchema).min(1),
}).strict();

function normalizeText(value) {
  return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

export function validateQuestions(questions) {
  const seen = [];
  return questions.filter((item) => {
    if (!item.topic || !item.explanation) return false;
    if (item.type === 'single_choice') {
      if (!Array.isArray(item.options) || item.options.length !== 4 || item.correct?.length !== 1) return false;
    } else if (item.type === 'multi_choice') {
      if (!Array.isArray(item.options) || item.options.length < 4 || item.options.length > 5 || !item.correct || item.correct.length < 2) return false;
    } else if (item.type === 'code_output') {
      if (typeof item.code !== 'string' || !item.code.trim() || !item.options || item.correct?.length !== 1) return false;
    } else if (item.type === 'short_answer') {
      if (!Array.isArray(item.accepted_answers) || item.accepted_answers.length < 1) return false;
    } else if (item.type === 'practical') {
      if (!Array.isArray(item.rubric) || item.rubric.length < 1) return false;
      const sum = item.rubric.reduce((total, row) => total + row.points, 0);
      if (!item.max_points || item.max_points !== sum) return false;
    }
    if (item.correct?.some((index) => index >= (item.options?.length || 0))) return false;
    const key = normalizeText(item.question);
    if (seen.some((existing) => existing === key || (key.length > 20 && (key.includes(existing) || existing.includes(key))))) return false;
    seen.push(key);
    return true;
  });
}

export async function generateAssessment({
  topic,
  subtopics,
  skills,
  difficulty,
  count,
  types,
  language,
  weakSubtopics = [],
  materials = [],
}) {
  const system = SYSTEM_PROMPT.replaceAll('{{language}}', language || 'қазақша');
  const user = JSON.stringify({
    topic,
    subtopics,
    skills,
    difficulty,
    count,
    types,
    weak_subtopics: weakSubtopics,
    source_materials: materials.map((material) => ({
      file_name: material.fileName,
      source: material.source,
      content: material.content,
    })),
  });
  const result = await chatJson(system, user, assessmentSchema);
  const valid = validateQuestions(result.questions);
  if (valid.length < count) {
    throw Object.assign(new Error('Жарамды сұрақтар жеткіліксіз. AI генерациясын қайта тексеріп көріңіз.'), {
      code: 'INSUFFICIENT_VALID_QUESTIONS',
      status: 502,
    });
  }
  return valid.slice(0, count);
}

export function normalizeAnswer(value) {
  return String(value || '').toLocaleLowerCase('kk-KZ').replace(/\s+/g, ' ').trim();
}

export async function gradePractical(question, answer) {
  const schema = z.object({
    preliminary_score: z.number().int().min(0).max(question.max_points || 100),
    feedback: z.string().trim().min(1),
  }).strict();
  const system = 'Сен практикалық тапсырманы rubric бойынша алдын ала бағалайсың. Тек JSON қайтар.';
  const user = JSON.stringify({ question: question.question, rubric: question.rubric, max_points: question.max_points, answer });
  return chatJson(system, user, schema);
}
