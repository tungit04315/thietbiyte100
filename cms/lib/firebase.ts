import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

export const cloudEnabled = () => !!process.env.FIREBASE_SERVICE_ACCOUNT;

export function store() {
  if (!getApps().length) initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!)) });
  return getFirestore();
}
