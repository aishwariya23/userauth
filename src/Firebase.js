
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  // Add Firebase Config here
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
