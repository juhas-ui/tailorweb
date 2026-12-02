import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut
} from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // 1. Added Firestore import

const firebaseConfig = {
  apiKey: "AIzaSyBOzS91EO2aSuzEgaeTQA-HSvsuccDJBTo",
  authDomain: "ai-tailor-d6439.firebaseapp.com",
  projectId: "ai-tailor-d6439",
  storageBucket: "ai-tailor-d6439.firebasestorage.app",
  messagingSenderId: "859947586521",
  appId: "1:859947586521:web:8c9d2ea220267006d23fc8",
  measurementId: "G-5RQPTNWTWK"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Export Auth & Database Services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app); // 2. Initialized and exported 'db'

export { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  signOut 
};

export default app;