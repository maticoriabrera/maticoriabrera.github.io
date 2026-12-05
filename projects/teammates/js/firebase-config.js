import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCwyZjMyWFRSwQhHG9uHoyOFxGHleQN1O0",
  authDomain: "last-minute-player.firebaseapp.com",
  databaseURL: "https://last-minute-player-default-rtdb.firebaseio.com",
  projectId: "last-minute-player",
  storageBucket: "last-minute-player.firebasestorage.app",
  messagingSenderId: "783900060710",
  appId: "1:783900060710:web:0bfcfacd57e5986be14ae7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getDatabase(app);