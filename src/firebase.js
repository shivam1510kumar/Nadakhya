// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Optional: Only use analytics if running in browser
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyAMUAUlD7mp_AzFxHTl_Q1rAF1N-CRi_ig",
  authDomain: "app-adde8.firebaseapp.com",
  databaseURL: "https://app-adde8-default-rtdb.firebaseio.com",
  projectId: "app-adde8",
  storageBucket: "app-adde8.appspot.com",
  messagingSenderId: "665337658432",
  appId: "1:665337658432:web:61513195b67272b7fdb3a5",
  measurementId: "G-S5FNSCTNMG"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Exports for use in components
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// ✅ Safe Analytics Initialization (optional)
export let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});
