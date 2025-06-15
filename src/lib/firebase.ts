
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore"; // Import Firestore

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
    'appId',
    'messagingSenderId'
  ];
  let configErrorDetected = false;
  let missingKeysMessage = "Errores de configuración de Firebase detectados:\n";

  for (const key of essentialKeys) {
    if (!firebaseConfig[key]) {
      const envVarName = `NEXT_PUBLIC_FIREBASE_${key.replace(/([A-Z])/g, '_$1').toUpperCase()}`;
      missingKeysMessage += `- Falta '${key}'. Asegúrate de que '${envVarName}' está configurada en tu archivo .env.\n`;
      configErrorDetected = true;
    }
  }

  if (configErrorDetected) {
    missingKeysMessage += "\nPor favor, verifica tu archivo .env y reinicia el servidor de desarrollo Next.js.";
    console.error(missingKeysMessage);
  } else if (firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("AIza")) {
    console.warn(
        "Advertencia de Configuración de Firebase: El formato de 'apiKey' parece incorrecto. " +
        "Asegúrate de que 'NEXT_PUBLIC_FIREBASE_API_KEY' es correcto en tu archivo .env y reinicia el servidor."
    );
  } else {
    // console.log("Configuración de Firebase cargada correctamente desde las variables de entorno.");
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
const db: Firestore = getFirestore(app); // Initialize Firestore

export { app, auth, db }; // Export db
