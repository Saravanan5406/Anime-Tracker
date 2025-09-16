
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "studio-8142812883-6e9ec",
  appId: "1:767177697111:web:3152af7b78653c75a0c012",
  storageBucket: "studio-8142812883-6e9ec.firebasestorage.app",
  apiKey: "AIzaSyAvJYhiRakUFPTciRvmriiiBuUYZWgGNlY",
  authDomain: "studio-8142812883-6e9ec.firebaseapp.com",
  messagingSenderId: "767177697111",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, sendPasswordResetEmail };
