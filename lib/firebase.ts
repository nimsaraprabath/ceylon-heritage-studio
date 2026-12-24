import { getApp, getApps, initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDNoHV0sy-2VQldBh_pJFEJviPHv3JdaSM",
  authDomain: "mahamaya-86e63.firebaseapp.com",
  projectId: "mahamaya-86e63",
  storageBucket: "mahamaya-86e63.firebasestorage.app",
  messagingSenderId: "65299443891",
  appId: "1:65299443891:web:10a3ef05f4cb53a78a00c6",
  measurementId: "G-QCQNK3B1BM",
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
