import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";

export function getFirebaseAdminApp() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!projectId) throw new Error("FIREBASE_PROJECT_ID is missing");
  if (Boolean(clientEmail) !== Boolean(privateKey)) throw new Error("Both Firebase service account fields are required");
  return getApps()[0] ?? initializeApp({
    projectId,
    credential: clientEmail && privateKey
      ? cert({ projectId, clientEmail, privateKey })
      : applicationDefault(),
  });
}

