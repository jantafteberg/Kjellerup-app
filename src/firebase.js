import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getMessaging } from "firebase/messaging";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD9VufjwPPqKGtgJ9Dp8RFg29msIaapWOc",
  authDomain: "kjellerup-lokalraad.firebaseapp.com",
  projectId: "kjellerup-lokalraad",
  storageBucket: "kjellerup-lokalraad.firebasestorage.app",
  messagingSenderId: "876330730576",
  appId: "1:876330730576:web:da198a4f9e374105c33d55",
  measurementId: "G-33XCZYS2WC"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const messaging = getMessaging(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();