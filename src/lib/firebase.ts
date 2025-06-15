
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

// IMPORTANT: Ensure you have these values in your .env file (e.g., .env.local)
// and they are prefixed with NEXT_PUBLIC_ as shown below.
// Example: NEXT_PUBLIC_FIREBASE_API_KEY="your_actual_api_key"
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID // Optional
};

// Runtime check for essential Firebase configuration values during development
if (process.env.NODE_ENV === 'development') {
  const essentialKeys: (keyof typeof firebaseConfig)[] = [
    'apiKey',
    'authDomain',
    'projectId',
  ];
  let configErrorDetected = false;
  for (const key of essentialKeys) {
    if (!firebaseConfig[key]) {
      console.error(
        `Firebase Config Error: '${key}' is missing. ` +
        `Please ensure 'NEXT_PUBLIC_FIREBASE_${key.toUpperCase()}' is correctly set in your .env file ` +
        `and that you have restarted the development server.`
      );
      configErrorDetected = true;
    }
  }
  if (configErrorDetected) {
    console.error(
      "Critical Firebase configuration is missing. Firebase services will likely fail. " +
      "Verify your .env file and restart the Next.js development server."
    );
  }
}

// Initialize Firebase
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth: Auth = getAuth(app);

export { app, auth };

