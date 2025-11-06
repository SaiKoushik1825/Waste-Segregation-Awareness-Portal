import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyC8H7f448YFGEbFL9ZmlEtXrA_FBVk3MRY",
  authDomain: "waste-awareness-portal.firebaseapp.com",
  projectId: "waste-awareness-portal",
  storageBucket: "waste-awareness-portal.firebasestorage.app",
  messagingSenderId: "100668280643",
  appId: "1:100668280643:web:4e8c510321c84f3fb1a9f6",
  measurementId: "G-3LS139C933"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);