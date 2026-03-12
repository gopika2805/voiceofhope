import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB7iqSM4Um36wpgokXd1V6tIaTgTQ_Ak-4",
  authDomain: "voice-of-hope-e2efb.firebaseapp.com",
  projectId: "voice-of-hope-e2efb",
  storageBucket: "voice-of-hope-e2efb.firebasestorage.app",
  messagingSenderId: "531146345774",
  appId: "1:531146345774:web:b22f59e51a1b2dd593bebf",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
