import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Ganti dengan konfigurasi Firebase Anda
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB46i4optyIh8Vx9vhwlrAvb5Gg2vGHn-o",
  authDomain: "comment-ecomerce.firebaseapp.com",
  projectId: "comment-ecomerce",
  storageBucket: "comment-ecomerce.firebasestorage.app",
  messagingSenderId: "113536273248",
  appId: "1:113536273248:web:be0c080dc26f66ae5e2c05",
  measurementId: "G-GPPHJMJSX4"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore
const db = getFirestore(app);

// PASTIKAN BARIS INI ADA! Ini adalah bagian yang paling penting.
export { db };