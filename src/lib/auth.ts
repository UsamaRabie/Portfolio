import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import { getFirebaseApp } from "./firebase";

function auth() {
  return getAuth(getFirebaseApp());
}

export function login(email: string, password: string): Promise<void> {
  return signInWithEmailAndPassword(auth(), email, password).then(() => undefined);
}

export function logout(): Promise<void> {
  return signOut(auth());
}

export function subscribeAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth(), callback);
}
