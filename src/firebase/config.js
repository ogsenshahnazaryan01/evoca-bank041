
import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBrmiG1jfC1bYlkS9lg93DdoecIjqFoio0",
  authDomain: "evoca-bank-5c1de.firebaseapp.com",
  projectId: "evoca-bank-5c1de",
  storageBucket: "evoca-bank-5c1de.firebasestorage.app",
  messagingSenderId: "322500998317",
  appId: "1:322500998317:web:f085743fdd3ce7c1394224"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();

export default app;
