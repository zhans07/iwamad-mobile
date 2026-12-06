
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: "AIzaSyCM3s6fU4N23h3ZYBpdQx_tISzLszodDW4",
  authDomain: "iwamad-chat-6cf2c.firebaseapp.com",
  databaseURL: "https://iwamad-chat-6cf2c-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "iwamad-chat-6cf2c",
  storageBucket: "iwamad-chat-6cf2c.firebasestorage.app",
  messagingSenderId: "716283296238",
  appId: "1:716283296238:web:034bb485fce1a02ede36ff"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
