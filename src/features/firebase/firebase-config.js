// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDTrzasJuWe_N7NheZFKOAUoxo2aSJGHFE",
  authDomain: "react-firebase-afternoon-c6c99.firebaseapp.com",
  projectId: "react-firebase-afternoon-c6c99",
  storageBucket: "react-firebase-afternoon-c6c99.firebasestorage.app",
  messagingSenderId: "429834456436",
  appId: "1:429834456436:web:5eea120086f1ee045d3021",
  measurementId: "G-3QVSEHKQ50"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

initializeApp(firebaseConfig);
const auth = getAuth();
export {auht};
