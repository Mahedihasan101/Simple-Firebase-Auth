// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBoTMi19yEP5praMlj-4jdx6X84vDB_3Wo",
  authDomain: "simple-firebase-auth-2-57301.firebaseapp.com",
  projectId: "simple-firebase-auth-2-57301",
  storageBucket: "simple-firebase-auth-2-57301.firebasestorage.app",
  messagingSenderId: "286900699897",
  appId: "1:286900699897:web:791f5630839e84c7e5d828"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);