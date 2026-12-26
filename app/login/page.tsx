"use client";

import { signIn, signOut, useSession } from "@/lib/auth-client";
import { useState } from "react";

export default function LoginPage() {
  const { data: session, isPending } = useSession();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await signIn.social({
        provider: "google",
        callbackURL: window.location.origin,
      });
      if (result.error) {
        setError(result.error.message || "Failed to sign in with Google.");
      }
    } catch {
      setError("Failed to start Google sign-in.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setError(null);
    await signOut();
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-xl border border-zinc-200 p-6 shadow-sm dark:border-zinc-800">
        <h1 className="text-xl font-semibold">Sign in to Lernivo</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Use your Google account to continue.
        </p>

        {isPending ? (
          <p className="mt-6 text-sm text-zinc-500">Checking session…</p>
        ) : session ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-lg bg-zinc-100 p-3 text-sm dark:bg-zinc-900">
              <p className="font-medium">{session.user.name}</p>
              <p className="text-zinc-600 dark:text-zinc-400">
                {session.user.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              {loading ? "Redirecting…" : "Continue with Google"}
            </button>
            {error && (
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
