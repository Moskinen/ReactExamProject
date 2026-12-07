// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA_gOoBcOUyb4AewRhX5lq9qCSjO6JCq5w",
  authDomain: "reactexamproject-7d294.firebaseapp.com",
  projectId: "reactexamproject-7d294",
  storageBucket: "reactexamproject-7d294.firebasestorage.app",
  messagingSenderId: "449857018181",
  appId: "1:449857018181:web:495261a35fd2a1167fc62c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getFirestore(app)

export { app, database }