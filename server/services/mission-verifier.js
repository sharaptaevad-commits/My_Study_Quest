import { z } from 'zod';
import { chatJson } from './llm.js';

// Verification pass. After missions are generated, a second LLM call checks each
// quiz question and flashcard against its source quote and the topic text. Items
// whose answer is not supported by the document are flagged (or dropped), so a
// teacher never publishes a fabricated fact.

export const verifyItemSchema = z.object({
  questionIndex: z.number().int().min(0).max(99),
  supported: z.boolean(),
  reason: z.string().trim().max(300).optional(),
});

export const verifyFlashcardSchema = z.object({
  flashcardIndex: z.number().int().min(0).max(99),
  supported: z.boolean(),
  reason: z.string().trim().max(300).optional(),
});

export const verifyMissionSchema = z.object({
  questions: z.array(verifyItemSchema).min(0).max(20),
  flashcards: z.array(verifyFlashcardSchema).min(0).max(20),
}).strict();

const VERIFY_SYSTEM = [
  'You are a strict fact-checker for a learning mission. You are given a topic title, its source text (the only allowed evidence), and a mission (quiz questions and flashcards).',
  'For each quiz question, decide whether its correct answer is directly supported by the source text (use the sourceQuote and the full source text as evidence).',
  'For each flashcard, decide whether the answer ("back") is supported by the source text.',
  'Be conservative: if the source text does not clearly support the answer, mark supported=false. Do not use prior knowledge.',
  'Return exactly one JSON object with "questions" (array of {questionIndex, supported, reason?}) and "flashcards" (array of {flashcardIndex, supported, reason?}). Cover every index that was provided.',
].join(' ');

function buildVerifyUser({ title, sourceText, quiz, flashcards }) {
  const quizPart = quiz.map((item, index) => ({
    questionIndex: index,
    question: item.question,
    options: item.options,
    correctIndex: item.correctIndex,
    correctAnswer: item.options[item.correctIndex] || '',
    explanation: item.explanation,
    sourceQuote: item.sourceQuote || '',
  }));
  const flashPart = flashcards.map((item, index) => ({
    flashcardIndex: index,
    front: item.front,
    back: item.back,
    sourceQuote: item.sourceQuote || '',
  }));
  return `Topic title: ${title}\n\nSource text:\n${sourceText}\n\nQuiz:\n${JSON.stringify(quizPart, null, 2)}\n\nFlashcards:\n${JSON.stringify(flashPart, null, 2)}`;
}

/**
 * Verify a mission's quiz and flashcards against the source text.
 *
 * Returns { quiz, flashcards, dropped: { questionIndexes, flashcardIndexes },
 * flagged: { questionIndexes, flashcardIndexes } }. Unsupported items are
 * removed from the returned arrays (dropped) and also recorded as flagged so the
 * UI can warn the teacher which items were removed.
 */
export async function verifyMission({ title, sourceText, quiz, flashcards }, options = {}) {
  if (!process.env.LLM_API_KEY) {
    // Without an LLM we cannot verify; pass through unchanged but mark nothing.
    return { quiz, flashcards, dropped: { questionIndexes: [], flashcardIndexes: [] }, flagged: { questionIndexes: [], flashcardIndexes: [] } };
  }
  let verdict;
  try {
    verdict = await chatJson(VERIFY_SYSTEM, buildVerifyUser({ title, sourceText, quiz, flashcards }), verifyMissionSchema, options);
  } catch (error) {
    // A verification failure should not block publishing; surface it but keep items.
    return { quiz, flashcards, dropped: { questionIndexes: [], flashcardIndexes: [] }, flagged: { questionIndexes: [], flashcardIndexes: [] }, error: error.code || 'VERIFY_FAILED' };
  }
  const questionVerdicts = new Map(verdict.questions.map((item) => [item.questionIndex, item.supported]));
  const flashcardVerdicts = new Map(verdict.flashcards.map((item) => [item.flashcardIndex, item.supported]));

  const keptQuiz = [];
  const droppedQuestionIndexes = [];
  quiz.forEach((item, index) => {
    if (questionVerdicts.get(index) === false) droppedQuestionIndexes.push(index);
    else keptQuiz.push(item);
  });
  const keptFlash = [];
  const droppedFlashIndexes = [];
  flashcards.forEach((item, index) => {
    if (flashcardVerdicts.get(index) === false) droppedFlashIndexes.push(index);
    else keptFlash.push(item);
  });
  return {
    quiz: keptQuiz,
    flashcards: keptFlash,
    dropped: { questionIndexes: droppedQuestionIndexes, flashcardIndexes: droppedFlashIndexes },
    flagged: { questionIndexes: droppedQuestionIndexes, flashcardIndexes: droppedFlashIndexes },
  };
}

export default { verifyMission, verifyMissionSchema };
