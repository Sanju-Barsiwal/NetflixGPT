// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDunUO5FEUUR-bUZ_-2bl-rJXTgI1REpms',
  authDomain: 'netflixgpt-3871e.firebaseapp.com',
  projectId: 'netflixgpt-3871e',
  storageBucket: 'netflixgpt-3871e.firebasestorage.app',
  messagingSenderId: '107658906962',
  appId: '1:107658906962:web:39eae4296401b54e02be8b',
  measurementId: 'G-W3GNLECSJE',
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
