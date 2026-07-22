import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import appletConfig from "../../firebase-applet-config.json";

// Default applet config from auto-provisioning
const fallbackConfig = {
  apiKey: appletConfig.apiKey || "AIzaSyDScYeGTOYbuHT7cB8r_tKbzhUqUbCQ4LY",
  authDomain: appletConfig.authDomain || "teak-skein-409p9.firebaseapp.com",
  projectId: appletConfig.projectId || "teak-skein-409p9",
  storageBucket: appletConfig.storageBucket || "teak-skein-409p9.firebasestorage.app",
  messagingSenderId: appletConfig.messagingSenderId || "1078461513277",
  appId: appletConfig.appId || "1:1078461513277:web:794c1b6f9c933b8a2d3454"
};

export interface FirebaseConfigType {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  databaseId?: string;
}

// Check if user has stored custom configuration in localStorage or Env variables
export const getFirebaseConfig = (): { config: FirebaseConfigType; isCustom: boolean } => {
  try {
    const customRaw = localStorage.getItem("ai_rph_custom_firebase");
    if (customRaw) {
      const custom = JSON.parse(customRaw);
      if (custom.apiKey && custom.projectId) {
        return { config: custom, isCustom: true };
      }
    }
  } catch (err) {
    console.error("Error reading custom Firebase config from localStorage:", err);
  }

  // Check if env variables are provided (via Vite's import.meta.env)
  const metaEnv = (import.meta as any).env || {};
  const envConfig: FirebaseConfigType = {
    apiKey: metaEnv.VITE_FIREBASE_API_KEY || "",
    authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || "",
    projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || "",
    storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: metaEnv.VITE_FIREBASE_APP_ID || "",
    databaseId: metaEnv.VITE_FIREBASE_FIRESTORE_DB_ID || ""
  };

  if (envConfig.apiKey && envConfig.projectId) {
    return { config: envConfig, isCustom: true };
  }

  // Fallback to the auto-provisioned applet config
  return { config: fallbackConfig, isCustom: false };
};

const { config: firebaseConfig, isCustom } = getFirebaseConfig();

// Initialize or retrieve Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize services
export const auth = getAuth(app);

// Use database ID from applet config if present, or custom config ID, or fallback database ID
const dbId = firebaseConfig.databaseId || appletConfig.firestoreDatabaseId || "ai-studio-airphpendidikani-9e665346-7060-4ab6-9c78-a0faf66cf38a";

export const db = dbId ? getFirestore(app, dbId) : getFirestore(app);

export { app, firebaseConfig, isCustom };

