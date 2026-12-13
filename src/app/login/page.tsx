"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/components/Providers";
import { ADMIN_EMAIL, isAdminEmail } from "@/lib/admin";

export default function LoginPage() {
  const { state, ready, login } = useStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const showAdminPassword = isAdminEmail(email);

  useEffect(() => {
    if (!ready) return;
    if (state.email && state.company) router.replace("/app");
    else if (state.email) router.replace("/onboarding");
  }, [ready, state.email, state.company, router]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Skriv en gyldig e-mail");
      return;
    }
    const err = login(email, showAdminPassword ? password : undefined);
    if (err) {
      setError(err);
      return;
    }
    // Admin always gets company; returning users may already have one.
    const next = isAdminEmail(email) || state.company ? "/app" : "/onboarding";
    router.push(next);
  }

  return (
    <main className="app-shell">
      <div className="topbar">
        <Link href="/" className="brand">
          <strong>SprøjteLog</strong>
          <span>Log ind</span>
        </Link>
      </div>

      <div className="panel hero-panel stack">
        <h1>Velkommen</h1>
        <p>
          Ingen adgangskode for almindelige brugere — din e-mail er din konto på
          denne enhed. Admin: {ADMIN_EMAIL}
        </p>
        <form className="stack" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="dig@firma.dk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {showAdminPassword ? (
            <div className="field">
              <label htmlFor="password">Admin-adgangskode</label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="Adgangskode"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          ) : null}
          {error ? <p className="error">{error}</p> : null}
          <button className="btn btn-primary btn-block" type="submit">
            Fortsæt
          </button>
        </form>
      </div>
    </main>
  );
}
