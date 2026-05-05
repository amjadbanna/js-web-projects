// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0a-5vuHpwzs4a__UXpnYugVMJksWP-vU",
  authDomain: "sprint2-77cf7.firebaseapp.com",
  projectId: "sprint2-77cf7",
  storageBucket: "sprint2-77cf7.firebasestorage.app",
  messagingSenderId: "347848591177",
  appId: "1:347848591177:web:f7ab81cb638edd24f37c98",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
