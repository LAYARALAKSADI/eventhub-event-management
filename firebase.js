import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBF3T13JujSEmvhXn2zisztPrcUHmn7_3w",
  authDomain: "eventhub-5f74a.firebaseapp.com",
  projectId: "eventhub-5f74a",
  storageBucket: "eventhub-5f74a.firebasestorage.app",
  messagingSenderId: "791933677570",
  appId: "1:791933677570:web:59111dbd80b0c9a569f71b",
  measurementId: "G-5VWFZ6QFW4"  // This is optional, you can keep it
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);