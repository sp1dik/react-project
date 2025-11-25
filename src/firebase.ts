import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAJEZKe_wzBmBFFVRqIVCAu14-5YoA982c",
    authDomain: "rybin-react.firebaseapp.com",
    projectId: "rybin-react",
    storageBucket: "rybin-react.appspot.com",
    messagingSenderId: "643715821155",
    appId: "1:643715821155:web:8d4f613fe1fa7623f41256"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };

