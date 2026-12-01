import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeAnswer, validateQuestions } from '../server/services/ai-assessment.js';

test('AI assessment validation accepts required question shapes', () => {
  const questions = [
    { type: 'single_choice', subtopic: 'Цикл', difficulty: 'easy', topic: 'C# циклдары', question: 'i мәні нешеге тең?', options: ['1', '2', '3', '4'], correct: [2], explanation: 'Үшінші нұсқа дұрыс.' },
    { type: 'multi_choice', subtopic: 'Массив', difficulty: 'medium', topic: 'Массивтер', question: 'Қай нұсқалар массив әдісі?', options: ['push', 'join', 'print', 'copy'], correct: [0, 1], explanation: 'Екі әдіс массивке қатысты.' },
    { type: 'code_output', subtopic: 'for', difficulty: 'medium', topic: 'Цикл', question: 'Нәтиже қандай?', code: 'Console.Write(1);', options: ['1', '2', '3', '4'], correct: [0], explanation: 'Программа 1 шығарады.' },
    { type: 'short_answer', subtopic: 'Айнымалы', difficulty: 'easy', topic: 'Айнымалылар', question: 'Бүтін сан типі?', accepted_answers: ['int'], explanation: 'C#-та int бүтін сан.' },
    { type: 'practical', subtopic: 'Функция', difficulty: 'hard', topic: 'Функциялар', question: 'Функция жаз.', rubric: [{ criterion: 'Дұрыс', points: 10 }], max_points: 10, explanation: 'Дұрыс шешім.' },
  ];
  assert.equal(validateQuestions(questions).length, 5);
});

test('AI assessment validation rejects malformed and duplicate questions', () => {
  const malformed = [
    { type: 'single_choice', subtopic: 'A', difficulty: 'easy', topic: 'A', question: 'Қайталау сұрағы', options: ['A', 'B', 'C'], correct: [0], explanation: 'A' },
    { type: 'short_answer', subtopic: 'B', difficulty: 'easy', topic: 'B', question: 'Қайталау сұрағы', accepted_answers: [], explanation: 'B' },
  ];
  assert.equal(validateQuestions(malformed).length, 0);
});

test('short-answer normalization ignores case and whitespace', () => {
  assert.equal(normalizeAnswer('  INT  '), 'int');
  assert.equal(normalizeAnswer('Қазақ   тілі'), 'қазақ тілі');
});
