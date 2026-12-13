"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/Providers";

export default function OnboardingPage() {
  const { state, ready, setCompany } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [cvr, setCvr] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!state.email) router.replace("/login");
    else if (state.company) router.replace("/app");
  }, [ready, state.email, state.company, router]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanCvr = cvr.replace(/\s/g, "");
    if (!/^\d{8}$/.test(cleanCvr)) {
      setError("CVR skal være 8 cifre");
      return;
    }
    if (name.trim().length < 2) {
      setError("Skriv firmanavn");
      return;
    }
    setCompany({ name: name.trim(), cvr: cleanCvr });
    router.push("/app");
  }

  if (!ready || !state.email) {
    return (
      <div className="app-shell">
        <p className="muted">Indlæser…</p>
      </div>
    );
  }

  return (
    <main className="app-shell">
      <div className="brand" style={{ marginBottom: 20 }}>
        <strong>SprøjteLog</strong>
        <span>Opsætning</span>
      </div>

      <div className="panel stack">
        <h1>Din virksomhed</h1>
        <p>CVR bruges på alle journaler (Bilag 7).</p>
        <form className="stack" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Firmanavn</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Grøn Pleje ApS"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="cvr">CVR</label>
            <input
              id="cvr"
              inputMode="numeric"
              value={cvr}
              onChange={(e) => setCvr(e.target.value)}
              placeholder="12345678"
              required
            />
          </div>
          {error ? <p className="error">{error}</p> : null}
          <button className="btn btn-primary btn-block" type="submit">
            Gem og fortsæt
          </button>
        </form>
      </div>
    </main>
  );
}
