import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase configuration from firebase-applet-config.json
const firebaseConfig = {
  projectId: "resounding-variety-k5fd2",
  appId: "1:609469181794:web:deb9ba1af4b1c8b481c63b",
  apiKey: "AIzaSyAH1ovZJZZrg5_6ySb3FRbrxePd656-mpw",
  authDomain: "resounding-variety-k5fd2.firebaseapp.com",
  databaseId: "ai-studio-cdd676d6-7381-4e07-99e9-6d9b5dbbf242",
  storageBucket: "resounding-variety-k5fd2.firebasestorage.app",
  messagingSenderId: "609469181794"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-cdd676d6-7381-4e07-99e9-6d9b5dbbf242");
