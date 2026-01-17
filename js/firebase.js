// Firebase SDKs (CDN version)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBwN7NR7tpBY_43bWlJ18GSWybUynpKXVk",
  authDomain: "resume-builder-70556.firebaseapp.com",
  projectId: "resume-builder-70556",
  storageBucket: "resume-builder-70556.firebasestorage.app",
  messagingSenderId: "487277546578",
  appId: "1:487277546578:web:0dd2ed7f81e0f83507e38b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
