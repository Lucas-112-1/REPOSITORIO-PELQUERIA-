import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCZVYQ4pddMzdJpp5_9TtParL3bAzRzmVA",
  authDomain: "peluqueria-e7eda.firebaseapp.com",
  projectId: "peluqueria-e7eda",
  storageBucket: "peluqueria-e7eda.firebasestorage.app",
  messagingSenderId: "877520026540",
  appId: "1:877520026540:web:1436b63064dd0ed3e71809"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
