
"use client";
import type { LessonWord, QuizQuestion } from './QuizQuestion'; // Updated to relative path

// Function to shuffle an array (Fisher-Yates shuffle)
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Function to get random elements from an array, excluding one specific element
function getRandomElements<T>(array: T[], count: number, exclude?: T): T[] {
  const filteredArray = exclude ? array.filter(item => JSON.stringify(item) !== JSON.stringify(exclude)) : [...array];
  return shuffleArray(filteredArray).slice(0, count);
}

export function generateQuizQuestions(vocabulary: LessonWord[], numberOfQuestions: number = 15): QuizQuestion[] {
  if (vocabulary.length === 0) return [];

  // Remove shuffling to maintain the original order of the vocabulary list.
  const orderedVocabulary = vocabulary;
  const questions: QuizQuestion[] = [];
  
  for (let i = 0; i < Math.min(numberOfQuestions, orderedVocabulary.length); i++) {
    const correctWord = orderedVocabulary[i];

    const incorrectOptionsSource = vocabulary.filter(v => v.kichwa !== correctWord.kichwa);
    let incorrectOptions = getRandomElements(incorrectOptionsSource, 3);
    
    const options = shuffleArray([correctWord, ...incorrectOptions]);

    const questionType = Math.random() < 0.5 ? 'kichwaToMeaning' : 'meaningToKichwa';
    let questionText = '';

    if (questionType === 'kichwaToMeaning') {
      questionText = `¿Qué significa "${correctWord.kichwa}"?`;
    } else {
      questionText = `¿Cuál es la palabra Kichwa para "${correctWord.meaning}"?`;
    }
    
    questions.push({
      questionText,
      options,
      correctAnswer: correctWord,
      questionType: questionType
    });
  }
  return questions;
}
