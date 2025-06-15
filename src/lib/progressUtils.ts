
"use client";

import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, deleteField } from "firebase/firestore";

const COMPLETED_LESSONS_KEY_LEGACY = 'kichwaKuntur_completedLessons'; // Keep for potential migration or cleanup

// Helper to get current user UID
function getCurrentUserId(): string | null {
  return auth.currentUser ? auth.currentUser.uid : null;
}

export async function getCompletedLessonIds(): Promise<string[]> {
  const userId = getCurrentUserId();
  if (!userId) {
    // console.log("No user logged in. Cannot fetch completed lessons from Firestore.");
    return [];
  }

  try {
    const userDocRef = doc(db, "users", userId);
    const docSnap = await getDoc(userDocRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      return Array.isArray(data.completedLessons) ? data.completedLessons : [];
    } else {
      // console.log("User document does not exist yet for UID:", userId);
      return [];
    }
  } catch (error) {
    console.error("Error fetching completed lessons from Firestore:", error);
    return [];
  }
}

export async function markLessonAsCompleted(lessonId: string): Promise<void> {
  const userId = getCurrentUserId();
  if (!userId) {
    console.warn("No user logged in. Cannot mark lesson as completed in Firestore.");
    return;
  }

  try {
    const userDocRef = doc(db, "users", userId);
    // Use setDoc with merge: true to create the document or field if it doesn't exist,
    // and arrayUnion to add the lessonId without duplicates.
    await setDoc(userDocRef, { 
      completedLessons: arrayUnion(lessonId) 
    }, { merge: true });
    // console.log(`Lesson ${lessonId} marked as completed for user ${userId}`);
  } catch (error) {
    console.error(`Error marking lesson ${lessonId} as completed in Firestore:`, error);
  }
}

export async function isLessonCompleted(lessonId: string): Promise<boolean> {
  const completedIds = await getCompletedLessonIds();
  return completedIds.includes(lessonId);
}

export async function getNumberOfCompletedLessons(): Promise<number> {
  const completedIds = await getCompletedLessonIds();
  return completedIds.length;
}

export async function resetLessonProgress(): Promise<void> {
  const userId = getCurrentUserId();
  if (!userId) {
    console.warn("No user logged in. Cannot reset lesson progress in Firestore.");
    return;
  }

  try {
    const userDocRef = doc(db, "users", userId);
    // To reset, we can set completedLessons to an empty array or delete the field.
    // Setting to an empty array is often simpler.
    await updateDoc(userDocRef, {
      completedLessons: deleteField() // Or completedLessons: []
    });
    console.log(`Lesson progress reset for user ${userId}.`);
  } catch (error) {
    // If the document or field doesn't exist, updateDoc might throw an error.
    // We can choose to ignore this or handle it if necessary (e.g., if we used `completedLessons: []`).
    // For deleteField, it's fine if the field doesn't exist.
    if ((error as any).code === 'not-found') {
        console.log(`No progress to reset for user ${userId} or document does not exist.`);
    } else {
        console.error(`Error resetting lesson progress for user ${userId} in Firestore:`, error);
    }
  }
  
  // Optionally, clear legacy localStorage if it exists
  if (typeof window !== 'undefined') {
    localStorage.removeItem(COMPLETED_LESSONS_KEY_LEGACY);
  }
}
