import { initializeApp } from "firebase/app";
import { 
  initializeAuth, 
  getAuth, 
  getReactNativePersistence 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyCZVYQ4pddMzdJpp5_9TtParL3bAzRzmVA",
  authDomain: "peluqueria-e7eda.firebaseapp.com",
  projectId: "peluqueria-e7eda",
  storageBucket: "peluqueria-e7eda.firebasestorage.app",
  messagingSenderId: "877520026540",
  appId: "1:877520026540:web:1436b63064dd0ed3e71809"
};

const app = initializeApp(firebaseConfig);

// web y móvil
let auth;
if (Platform.OS === "web") {
  auth = getAuth(app);
} else {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
}

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);
