import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { getFirebaseAdminApp } from "@/lib/firebase/admin";
import { currentFirebaseSession, clearSessionCookies } from "@/lib/firebase/session";
import { sameOrigin } from "@/lib/http/same-origin";

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  const session = await currentFirebaseSession(true, false);
  if (!session) return NextResponse.json({ error: "Sign in again to delete your account." }, { status: 401 });
  const signedInAt = session.identity.auth_time;
  if (typeof signedInAt !== "number" || Date.now() / 1000 - signedInAt > 300) {
    return NextResponse.json({ error: "Sign out, sign back in, and return here within five minutes to delete your account." }, { status: 403 });
  }

  try {
    const app = getFirebaseAdminApp();
    const db = getFirestore(app);
    // Keep the Auth record until cleanup succeeds so the learner can retry.
    await db.recursiveDelete(db.collection("users").doc(session.identity.sub));
    await getAuth(app).deleteUser(session.identity.sub);
  } catch {
    return NextResponse.json({ error: "Account deletion could not finish. Please try again or contact support." }, { status: 503 });
  }
  return clearSessionCookies(NextResponse.json({ ok: true }));
}
