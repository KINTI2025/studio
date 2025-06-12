
"use client";

const COMPLETED_LESSONS_KEY = 'kichwaKuntur_completedLessons';

export function getCompletedLessonIds(): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const storedData = localStorage.getItem(COMPLETED_LESSONS_KEY);
  return storedData ? JSON.parse(storedData) : [];
}

export function markLessonAsCompleted(lessonId: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  const completedIds = getCompletedLessonIds();
  if (!completedIds.includes(lessonId)) {
    completedIds.push(lessonId);
    localStorage.setItem(COMPLETED_LESSONS_KEY, JSON.stringify(completedIds));
  }
}

export function isLessonCompleted(lessonId: string): boolean {
  return getCompletedLessonIds().includes(lessonId);
}

export function getNumberOfCompletedLessons(): number {
  return getCompletedLessonIds().length;
}

// Helper function to reset progress for testing
export function resetLessonProgress(): void {
  if (typeof window === 'undefined') {
    return;
  }
  localStorage.removeItem(COMPLETED_LESSONS_KEY);
  console.log('Progreso de lecciones reseteado.');
}
