"use client";

import { useEffect, useState } from "react";
import { GoogleAuthProvider, OAuthProvider, signInWithCredential, signInWithPopup, type User } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb, googleProvider } from "@/lib/firebase/client";

declare global {
  interface Window {
    google?: { accounts: { id: {
      initialize(options: { client_id: string; callback: (response: { credential: string }) => void }): void;
      prompt(): void;
      cancel(): void;
    } } };
  }
}

export function GoogleSignIn() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const legalReady = termsAccepted && privacyAcknowledged;
  const configured = Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && process.env.NEXT_PUBLIC_FIREBASE_APP_ID);

  async function finishSignIn(user: User) {
    const auth = getFirebaseAuth();
    const db = getFirebaseDb();
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      displayName: user.displayName ?? user.email?.split("@")[0] ?? "Learner",
      avatarUrl: user.photoURL,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    const settingsRef = doc(db, "users", user.uid, "settings", "preferences");
    if (!(await getDoc(settingsRef)).exists()) {
      await setDoc(settingsRef, { payload: JSON.stringify({
        displayName: user.displayName ?? user.email?.split("@")[0] ?? "Learner",
        dailyGoalMinutes: 20,
        preferredStudyTime: "",
        furiganaByDefault: true,
        reducedMotion: false,
        highContrast: false,
        fontScale: 1,
        currentLevel: "N5",
        targetLevel: "N4",
      }) });
    }
    const response = await fetch("/api/auth/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken: await user.getIdToken(), refreshToken: user.refreshToken }) });
    if (!response.ok) throw new Error("Sign in could not be completed. Please try again.");
    await auth.signOut();
    window.location.assign("/consent");
  }

  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!configured || !clientId || !legalReady) return;
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = () => {
      window.google?.accounts.id.initialize({ client_id: clientId, callback: async ({ credential }) => {
        setBusy(true);
        setError("");
        try {
          const result = await signInWithCredential(getFirebaseAuth(), GoogleAuthProvider.credential(credential));
          await finishSignIn(result.user);
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : "Sign in could not be completed.");
          setBusy(false);
        }
      } });
      window.google?.accounts.id.prompt();
    };
    document.head.appendChild(script);
    return () => { window.google?.accounts.id.cancel(); script.remove(); };
  }, [configured, legalReady]);

  async function signIn() {
    setBusy(true);
    setError("");
    try {
      const auth = getFirebaseAuth();
      const result = await signInWithPopup(auth, googleProvider);
      await finishSignIn(result.user);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign in could not be completed.");
      setBusy(false);
    }
  }

  async function signInWithApple() {
    setBusy(true);
    setError("");
    try {
      const result = await signInWithPopup(getFirebaseAuth(), new OAuthProvider("apple.com"));
      await finishSignIn(result.user);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Apple sign-in could not be completed.");
      setBusy(false);
    }
  }

  return <div className="max-w-sm">
    <div className="mb-5 space-y-3 rounded-2xl border border-[#e3dfda] bg-white p-4 text-sm leading-6">
      <label className="flex items-start gap-3"><input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} className="mt-1 size-5 shrink-0 accent-black" /><span>I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">Terms of use</a>.</span></label>
      <label className="flex items-start gap-3"><input type="checkbox" checked={privacyAcknowledged} onChange={(event) => setPrivacyAcknowledged(event.target.checked)} className="mt-1 size-5 shrink-0 accent-black" /><span>I have read the <a href="/privacy" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">Privacy Policy</a> and <a href="/cookies" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">Cookie Policy</a>.</span></label>
    </div>
    <button type="button" onClick={signIn} disabled={busy || !configured || !legalReady} className="flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-[#333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:opacity-50">
      <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-white font-bold text-[#4285f4]">G</span>
      {busy ? "Signing in…" : "Continue with Google"}
    </button>
    {process.env.NEXT_PUBLIC_APPLE_SIGN_IN_ENABLED === "true" && <button type="button" onClick={signInWithApple} disabled={busy || !configured || !legalReady} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full border border-[#d8d3ce] bg-white px-6 text-sm font-medium text-black transition hover:bg-[#f5f3f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:opacity-50">
      Continue with Apple
    </button>}
    {!configured && <p className="mt-3 text-sm text-[#5f5b56]">Google sign-in is being set up.</p>}
    {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
  </div>;
}
