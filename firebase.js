// Mengimpor fungsi untuk menginisialisasi aplikasi Firebase
import { initializeApp } from "firebase/app";

// Mengimpor fungsi untuk mengakses database Firestore
import { getFirestore } from "firebase/firestore";

// Konfigurasi koneksi ke project Firebase milik SweetBites
// Nilai-nilai ini didapat dari Firebase Console saat membuat project
const firebaseConfig = {
  apiKey: "AIzaSyBLgQb0v8fkkVN9au-oRrNMGmCOkcm0bdM",         // Kunci API unik project
  authDomain: "sweetbites-66cde.firebaseapp.com",              // Domain untuk autentikasi
  projectId: "sweetbites-66cde",                               // ID project Firebase
  storageBucket: "sweetbites-66cde.firebasestorage.app",       // Tempat penyimpanan file
  messagingSenderId: "398635524429",                           // ID untuk Firebase Messaging
  appId: "1:398635524429:web:6007d395222fbabc8fd704",          // ID aplikasi web
  measurementId: "G-4LW8SQ9DW4"                               // ID untuk Google Analytics
};

// Menginisialisasi aplikasi Firebase dengan konfigurasi di atas
const app = initializeApp(firebaseConfig);

// Membuat koneksi ke Firestore dan mengekspornya agar bisa dipakai di file lain
// Gunakan: import { db } from "./firebase"
export const db = getFirestore(app);
