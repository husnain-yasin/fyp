import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCwcVqAAl8hRkkIYD8O2-BKi8HK9bvcCww",
  authDomain: "myproject-c999b.firebaseapp.com",
  projectId: "myproject-c999b",
  storageBucket: "myproject-c999b.firebasestorage.app",
  messagingSenderId: "426405993251",
  appId: "1:426405993251:web:4c881e8c73c185766b0a96",
  measurementId: "G-0Z4ZSPT10Y"
};
const getCurrentTimestamp = () => {
  return new Date().toISOString();
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db ,getCurrentTimestamp};