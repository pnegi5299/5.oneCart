import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY ,
  authDomain: "loginonecart-1ced1.firebaseapp.com",
  projectId: "loginonecart-1ced1",
  storageBucket: "loginonecart-1ced1.firebasestorage.app",
  messagingSenderId: "744818102657",
  appId: "1:744818102657:web:b0dd02589711b23c5d1880"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };