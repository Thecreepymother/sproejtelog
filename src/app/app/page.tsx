"use client";

import Link from "next/link";
import { RequireAuth } from "@/components/RequireAuth";
import { useStore } from "@/components/Providers";
import { SURFACE_LABELS } from "@/lib/types";

function HomeContent() {
  const { state, logout } = useStore();
  const recent = state.logs.slice(0, 10);

  return (
    <div className="stack">
      <div className="panel hero-panel stack">
        <h1>Klar til næste sprøjtning</h1>
        <p>Log behandlingen på under et minut. PDF klar til kommunen.</p>
        <Link className="btn btn-primary btn-block" href="/app/ny">
          + Ny sprøjtning
        </Link>
      </div>

      <div className="panel stack">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2>Seneste</h2>
          <button className="btn btn-ghost" type="button" onClick={logout}>
            Log ud
          </button>
        </div>

        {recent.length === 0 ? (
          <div className="empty">Ingen logs endnu. Opret den første.</div>
        ) : (
          <div className="list">
            {recent.map((log) => {
              const product = state.products.find((p) => p.id === log.productId);
              const customer = log.customerId
                ? state.customers.find((c) => c.id === log.customerId)
                : null;
              return (
                <div className="list-item" key={log.id}>
                  <div>
                    <strong>{log.location}</strong>
                    <div className="meta">
                      {log.date}
                      {log.time ? ` · ${log.time}` : ""} ·{" "}
                      {SURFACE_LABELS[log.surface]} · {product?.name}
                    </div>
                    <div className="meta">
                      {customer?.name ?? "Privat have"} · {log.areaValue}
                      {log.areaUnit === "m2" ? " m²" : " ha"}
                    </div>
                  </div>
                  {log.copySentAt ? (
                    <span className="badge">Kopi sendt</span>
                  ) : customer && customer.type !== "private" ? (
                    <span className="badge warn">Kopi mangler</span>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AppHomePage() {
  return (
    <RequireAuth>
      <HomeContent />
    </RequireAuth>
  );
}
