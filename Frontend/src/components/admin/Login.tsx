"use client";

import { useState } from "react";
import Logo from "@/components/Logo";
import { api } from "@/data/admin";
import { INPUT, LABEL, messageOf } from "./ui";

export default function Login({ onSignedIn }: { onSignedIn: () => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await api("/auth/login", "POST", { email: form.get("email"), password: form.get("password") });
      onSignedIn();
    } catch (err) {
      setError(messageOf(err));
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-midnight p-6">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 bg-white p-8 text-midnight">
        <div className="inline-block bg-midnight p-3 text-white">
          <Logo />
        </div>
        <h1 className="text-2xl font-light tracking-tight">Sign in to the CMS</h1>
        <label className={LABEL}>
          Email
          <input name="email" type="email" required autoComplete="username" className={INPUT} />
        </label>
        <label className={LABEL}>
          Password
          <input name="password" type="password" required autoComplete="current-password" className={INPUT} />
        </label>
        {error && (
          <p role="alert" className="border-l-4 border-kia-red bg-stone px-3 py-2 text-sm font-bold">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="btn btn-dark w-full">
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
