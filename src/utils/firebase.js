import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBcUVBCvbR7xS8FslQd8bIFj8ApFxo3Vcs",
  authDomain: "gemaverse-in.firebaseapp.com",
  projectId: "gemaverse-in",
  storageBucket: "gemaverse-in.appspot.com",
  messagingSenderId: "783007480533",
  appId: "1:783007480533:web:3f40f142d7e983c725c05c",
  measurementId: "G-TCKN7ZK0FG",
};

const app = initializeApp(firebaseConfig);

export const analytics =
  typeof window !== "undefined" ? getAnalytics(app) : null;
