import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAjrrl-l06hZE_NpCnxg-5h1Gs9PtvzO8",
  authDomain: "gaza-guide-20555.firebaseapp.com",
  projectId: "gaza-guide-20555",
  storageBucket: "gaza-guide-20555.firebasestorage.app",
  messagingSenderId: "669749725785",
  appId: "1:669749725785:web:79b2e198da035ea7dfbf48",
  measurementId: "G-4Y1FBHPS58"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);