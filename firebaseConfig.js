// firebaseConfig.js
// 👉 Create a project at Firebase Console (console.firebase.google.com),
//    then go to Project Settings > General > Your apps > Add a Web app,
//    and replace the config values below with your own.

import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyCuBKsl5fDiAaOTcJpzhBHwMUJoPtPMVis",
  authDomain: "hardwarerentalapp.firebaseapp.com",
  projectId: "hardwarerentalapp",
  storageBucket: "hardwarerentalapp.firebasestorage.app",
  messagingSenderId: "279339083709",
  appId: "1:279339083709:web:3dcd0b1eb84ec4f977d4d4",
};

// Prevent re-initializing app on Fast Refresh
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Auth: use AsyncStorage persistence on native, default on web
let auth;
try {
  auth =
    Platform.OS === "web"
      ? getAuth(app)
      : initializeAuth(app, {
          persistence: getReactNativePersistence(AsyncStorage),
        });
} catch (e) {
  // initializeAuth throws if already called (Fast Refresh) - fallback to getAuth
  auth = getAuth(app);
}

const db = getFirestore(app);

export { app, auth, db };
