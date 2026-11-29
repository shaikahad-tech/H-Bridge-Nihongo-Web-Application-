"use client";

import { useState } from "react";

export function AccountActions() {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(deleting: boolean) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(deleting ? "/api/auth/account" : "/api/auth/session", { method: "DELETE" });
      if (!response.ok) {
        const body = await response.json();
        setError(body.error ?? "Please try again.");
        return;
      }
      window.location.replace("/login");
    } catch {
      setError("Could not reach H-Bridge. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="account-actions" className="mt-6 rounded-[20px] border border-border bg-card p-5 sm:p-6">
      <h2 id="account-actions" className="text-xl font-semibold">Account</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="rounded-full border border-border px-4 py-2" disabled={busy} onClick={() => submit(false)}>Sign out</button>
        {!confirming && <button type="button" className="rounded-full border border-border px-4 py-2" disabled={busy} onClick={() => { setError(""); setConfirming(true); }}>Delete account</button>}
      </div>
      {confirming && (
        <div className="mt-4 space-y-3">
          <p>Deleting your H-Bridge account permanently removes your saved study progress and settings. This cannot be undone.</p>
          <button type="button" className="mr-3 rounded-full bg-red-700 px-4 py-2 text-white" disabled={busy} onClick={() => submit(true)}>Permanently delete account</button>
          <button type="button" className="px-3 py-2 underline" disabled={busy} onClick={() => { setConfirming(false); setError(""); }}>Cancel</button>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </section>
  );
}
