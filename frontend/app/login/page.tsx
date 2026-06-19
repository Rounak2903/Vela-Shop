"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Could not sign in");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-16 md:px-10">
      <p className="font-body text-xs uppercase tracking-widest2 text-gold">Welcome back</p>
      <h1 className="mt-2 font-display text-4xl text-ivory">Sign In</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label className="font-body text-xs uppercase tracking-widest2 text-muted">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full border border-hairline bg-transparent px-4 py-3 font-body text-sm text-ivory focus:border-gold focus:outline-none"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="font-body text-xs uppercase tracking-widest2 text-muted">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full border border-hairline bg-transparent px-4 py-3 font-body text-sm text-ivory focus:border-gold focus:outline-none"
            placeholder="••••••••"
          />
        </div>

        {error && <p className="font-body text-xs text-wine">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full border border-gold py-3.5 font-body text-xs uppercase tracking-widest2 text-gold transition-colors hover:bg-gold hover:text-ink disabled:opacity-60"
        >
          {submitting ? "Signing in…" : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center font-body text-sm text-muted">
        New to VELA?{" "}
        <Link href="/signup" className="gold-thread text-ivory">
          Create an account
        </Link>
      </p>
    </div>
  );
}
