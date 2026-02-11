import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDfLa4o_kTPOQGXyguGDWAIt1fi36J1axQ",
  authDomain: "job-portal-219f1.firebaseapp.com",
  projectId: "job-portal-219f1",
  storageBucket: "job-portal-219f1.firebasestorage.app",
  messagingSenderId: "116327175185",
  appId: "1:116327175185:web:10c4e1f0867f10f7ddcdb0",
  measurementId: "G-0K4MDGCFDZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
