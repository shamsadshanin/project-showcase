import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, query, where, updateDoc, doc, onSnapshot, deleteDoc, setDoc } from 'firebase/firestore';

import firebaseConfig from '../../firebase-applet-config.json';

console.log("Firebase Config:", {
  projectId: firebaseConfig.projectId,
  databaseId: (firebaseConfig as any).firestoreDatabaseId
});

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, (firebaseConfig as any).firestoreDatabaseId || '(default)');

export { collection, addDoc, getDocs, query, where, updateDoc, doc, onSnapshot, deleteDoc, setDoc };
