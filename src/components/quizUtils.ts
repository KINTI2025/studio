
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

export function generateQuizQuestions(vocabulary: LessonWord[], numberOfQuestions: number = 5): QuizQuestion[] {
  if (vocabulary.length === 0) return [];

  const shuffledVocabulary = shuffleArray(vocabulary);
  const questions: QuizQuestion[] = [];
  const usedWords: Set<string> = new Set(); 

  for (let i = 0; i < Math.min(numberOfQuestions, shuffledVocabulary.length); i++) {
    let currentWordIndex = i;
    let correctWord = shuffledVocabulary[currentWordIndex];
    
    // Ensure we pick an unused word if possible
    while (usedWords.has(correctWord.kichwa) && currentWordIndex < shuffledVocabulary.length -1) {
        currentWordIndex++;
        correctWord = shuffledVocabulary[currentWordIndex];
    }
    // If all remaining words are used, we might repeat, or break if no words left (edge case)
    if (usedWords.has(correctWord.kichwa) && questions.length < numberOfQuestions) {
        // This means all available unique words from this point are used.
        // For simplicity, we might generate fewer than numberOfQuestions or reuse.
        // Or find the first unused word from the beginning if any.
        const fallbackWord = vocabulary.find(v => !usedWords.has(v.kichwa));
        if (fallbackWord) correctWord = fallbackWord;
        else if (questions.length === 0) break; // Cannot form even one question
        else break; // Cannot form more unique questions
    }

    usedWords.add(correctWord.kichwa);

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

    if (questions.length >= numberOfQuestions) break;
  }
  return questions;
}
