"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "./Providers";
import { AppNav } from "./AppNav";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { state, ready } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!state.email) {
      router.replace("/login");
      return;
    }
    if (!state.company) {
      router.replace("/onboarding");
    }
  }, [ready, state.email, state.company, router]);

  if (!ready || !state.email || !state.company) {
    return (
      <div className="app-shell">
        <p className="muted">Indlæser…</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <strong>SprøjteLog</strong>
          <span>{state.company.name}</span>
        </div>
      </header>
      {children}
      <AppNav />
    </div>
  );
}
