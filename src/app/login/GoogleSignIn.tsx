"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GoogleAuthProvider, OAuthProvider, signInWithCredential, signInWithPopup, type User } from "firebase/auth";
import { getFirebaseApp, getFirebaseAuth, googleProvider } from "@/lib/firebase/client";

import { LEGAL_VERSION } from "@/lib/legal";

declare global {
  interface Window {
    google?: { accounts: { id: {
      initialize(options: { client_id: string; auto_select: boolean; callback: (response: { credential: string }) => void }): void;
      prompt(): void;
      cancel(): void;
    } } };
  }
}

async function finishSignIn(user: User) {
  const auth = getFirebaseAuth();
  const { doc, getDoc, getFirestore, serverTimestamp, setDoc } = await import("firebase/firestore");
  const db = getFirestore(getFirebaseApp());
  const profileWrite = setDoc(doc(db, "users", user.uid), {
    email: user.email,
    displayName: user.displayName ?? user.email?.split("@")[0] ?? "Learner",
    avatarUrl: user.photoURL,
    updatedAt: serverTimestamp(),
  }, { merge: true });
  const settingsRef = doc(db, "users", user.uid, "settings", "preferences");
  const preferencesWrite = getDoc(settingsRef).then((snapshot) => {
    if (snapshot.exists()) return;
    return setDoc(settingsRef, { payload: JSON.stringify({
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
  });
  await Promise.all([profileWrite, preferencesWrite]);
  const response = await fetch("/api/auth/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken: await user.getIdToken(), refreshToken: user.refreshToken, legalVersion: LEGAL_VERSION }) });
  if (!response.ok) throw new Error("Sign in could not be completed. Please try again.");
  await auth.signOut();
  window.location.replace("/dashboard");
}


export function GoogleSignIn() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const configured = Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && process.env.NEXT_PUBLIC_FIREBASE_APP_ID);

  const signingIn = useRef(false);
  const completeSignIn = useCallback(async (authenticate: () => Promise<{ user: User }>) => {
    if (signingIn.current) return;
    signingIn.current = true;
    setBusy(true);
    setError("");
    try {
      await finishSignIn((await authenticate()).user);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign in could not be completed.");
      signingIn.current = false;
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!configured || !clientId) return;
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = () => {
      if (signingIn.current) return;
      const oneTap = window.google?.accounts.id;
      oneTap?.initialize({
        client_id: clientId,
        auto_select: false,
        callback: ({ credential }) => {
          void completeSignIn(() => signInWithCredential(getFirebaseAuth(), GoogleAuthProvider.credential(credential)));
        },
      });
      oneTap?.prompt();
    };
    document.head.appendChild(script);
    return () => {
      script.onload = null;
      script.remove();
      window.google?.accounts.id.cancel();
    };
  }, [completeSignIn, configured]);

  function signIn() {
    window.google?.accounts.id.cancel();
    void completeSignIn(() => signInWithPopup(getFirebaseAuth(), googleProvider));
  }

  function signInWithApple() {
    window.google?.accounts.id.cancel();
    void completeSignIn(() => signInWithPopup(getFirebaseAuth(), new OAuthProvider("apple.com")));
  }

  return <div className="max-w-sm">
    <p id="sign-in-policies" className="mb-4 text-sm leading-6 text-[#5f5b56]">
      By continuing, you agree to the <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline">Terms of use</a> and acknowledge the <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">Privacy Policy</a> and <a href="/cookies" target="_blank" rel="noopener noreferrer" className="underline">Cookie Policy</a>.
    </p>
    <button type="button" onClick={signIn} aria-describedby="sign-in-policies" disabled={busy || !configured} className="flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-[#333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:opacity-50">
      <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-white font-bold text-[#4285f4]">G</span>
      {busy ? "Signing in…" : "Continue with Google"}
    </button>
    {process.env.NEXT_PUBLIC_APPLE_SIGN_IN_ENABLED === "true" && <button type="button" onClick={signInWithApple} aria-describedby="sign-in-policies" disabled={busy || !configured} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full border border-[#d8d3ce] bg-white px-6 text-sm font-medium text-black transition hover:bg-[#f5f3f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:opacity-50">
      Continue with Apple
    </button>}
    {!configured && <p className="mt-3 text-sm text-[#5f5b56]">Google sign-in is being set up.</p>}
    {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
  </div>;
}
