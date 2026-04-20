// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyDIrShLwVnLonzXOqpXPKp30hZNP_Qy3e4",
//   authDomain: "appings-72488.firebaseapp.com",
//   projectId: "appings-72488",
//   storageBucket: "appings-72488.appspot.com",
//   messagingSenderId: "264344287434",
//   appId: "1:264344287434:web:164e4966576ce01ac19c33",
//   measurementId: "G-1LR2LVJ1WW"
// };
const firebaseConfig = {
  apiKey: "AIzaSyDvH9buDj1f2iBAV42p3h8eQYd0paU5y1E",
  authDomain: "anmods-61f6d.firebaseapp.com",
  projectId: "anmods-61f6d",
  storageBucket: "anmods-61f6d.appspot.com",
  messagingSenderId: "271942057180",
  appId: "1:271942057180:web:ec504122bd8b053f6a0819"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const firestore = getFirestore(app)

export default firestore