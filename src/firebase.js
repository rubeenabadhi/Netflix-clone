// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from 'react-toastify'; // Fixed typo here

const firebaseConfig = {
  apiKey: "AIzaSyC6JlsPzsGd7qZ1t9Ig0gXK3V0ZBlTH4mk",
  authDomain: "netflix-clone-6dc58.firebaseapp.com",
  projectId: "netflix-clone-6dc58",
  storageBucket: "netflix-clone-6dc58.firebasestorage.app",
  messagingSenderId: "94236711719",
  appId: "1:94236711719:web:665e677acb53250766a702"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);     
const db = getFirestore(app);   

const signUp = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, 'user'), {
      uid: user.uid,
      name,
      authProvider: 'local',
      email
    });
  } catch (error) {
    console.error(error);
    // Fixed string splitting layout: e.g., "auth/email-already-in-use" -> "email already in use"
    const readableError = error.code.split('/')[1].split('-').join(' ');
    toast.error(readableError);
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error(error);
    // Fixed string splitting layout here as well
    const readableError = error.code.split('/')[1].split('-').join(' ');
    toast.error(readableError);
  }
};

const logout = () => {
  signOut(auth);
};

export { auth, db, login, signUp, logout };