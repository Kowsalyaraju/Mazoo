// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBFwaoNn6Q8hoysPGkyl9DFyYsP4Ic7Q2o",
  authDomain: "ecommerce-mazoo.firebaseapp.com",
  projectId: "ecommerce-mazoo",
  storageBucket: "ecommerce-mazoo.firebasestorage.app",
  messagingSenderId: "565375522627",
  appId: "1:565375522627:web:582227a6d24620c355c1f6",
  measurementId: "G-EM4VPMGCLQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth