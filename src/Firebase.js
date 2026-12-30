
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAchssBjtn8NAl1WPfYWsAvBOkq_6moigo",
  authDomain: "fir-demo-cc9d0.firebaseapp.com",
  projectId: "fir-demo-cc9d0",
  storageBucket: "fir-demo-cc9d0.firebasestorage.app",
  messagingSenderId: "954241127072",
  appId: "1:954241127072:web:ff71177068c9d03ac7afc5",
  measurementId: "G-610NBN3FL7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
