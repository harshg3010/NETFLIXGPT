// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAwv-RJPyx_8Pknbvedbo2mxNOL_I-bCqw",
  authDomain: "netflixgpt-ebf8a.firebaseapp.com",
  projectId: "netflixgpt-ebf8a",
  storageBucket: "netflixgpt-ebf8a.firebasestorage.app",
  messagingSenderId: "128582117947",
  appId: "1:128582117947:web:aa188ea258cc17529c0a1e",
  measurementId: "G-ZJHZ3DWTV7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);
export const auth = getAuth(app);

