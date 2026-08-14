// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBWf8usTCy3BJVi1-GtrcLln6C6gJzW_cw",
  authDomain: "labeneko-diary-a578f.firebaseapp.com",
  projectId: "labeneko-diary-a578f",
  storageBucket: "labeneko-diary-a578f.firebasestorage.app",
  messagingSenderId: "565391847443",
  appId: "1:565391847443:web:f1ed64d1a778b55f0b0fe6",
  measurementId: "G-8P31NSNZGV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}