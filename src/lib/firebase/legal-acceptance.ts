import { getFirestore } from "firebase-admin/firestore";
import { getFirebaseAdminApp } from "./admin";
import { LEGAL_VERSION } from "@/lib/legal";

export function legalAcceptanceRef(uid: string) {
  return getFirestore(getFirebaseAdminApp()).doc(`users/${uid}/agreements/${LEGAL_VERSION}`);
}

export async function hasLegalAcceptance(uid: string) {
  const doc = await legalAcceptanceRef(uid).get();
  return doc.exists && doc.get("version") === LEGAL_VERSION;
}
