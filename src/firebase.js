import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";       // ✅ For authentication
import { getAnalytics } from "firebase/analytics"; // ✅ For analytics (optional)

// 🔥 Your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyBuUXdOiy_Rg2M4YEtYpj4aG_iyM7l1f7E",
  authDomain: "my-first-project-feb54.firebaseapp.com",
  databaseURL: "https://my-first-project-feb54-default-rtdb.firebaseio.com",
  projectId: "my-first-project-feb54",
  storageBucket: "my-first-project-feb54.firebasestorage.app",
  messagingSenderId: "1027780118427",
  appId: "1:1027780118427:web:c42cdde02ae461bcf6433e",
  measurementId: "G-851VP62TBG"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication
export const auth = getAuth(app);

// ✅ (Optional) Initialize Analytics
export const analytics = getAnalytics(app);
