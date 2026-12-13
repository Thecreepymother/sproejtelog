"use client";

import { useMemo, useState } from "react";
import { RequireAuth } from "@/components/RequireAuth";
import { useStore } from "@/components/Providers";
import { downloadJournalPdf, mailtoCopy } from "@/lib/pdf";
import { SURFACE_LABELS } from "@/lib/types";

function JournalContent() {
  const { state, markCopySent, deleteLog } = useStore();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    return state.logs.filter((log) => {
      if (from && log.date < from) return false;
      if (to && log.date > to) return false;
      if (customerId === "private" && log.customerId) return false;
      if (customerId && customerId !== "private" && log.customerId !== customerId)
        return false;
      return true;
    });
  }, [state.logs, from, to, customerId]);

  function exportPdf() {
    try {
      downloadJournalPdf(state, filtered, "Sprøjtejournal");
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "PDF fejlede");
    }
  }

  function sendOne(id: string) {
    const log = state.logs.find((l) => l.id === id);
    if (!log) return;
    const href = mailtoCopy(state, log);
    markCopySent(id);
    if (href) window.location.href = href;
    else setError("Kunden mangler e-mail");
  }

  function canDelete(date: string) {
    return date === new Date().toISOString().slice(0, 10);
  }

  return (
    <div className="stack">
      <div className="panel stack">
        <h1>Journal</h1>
        <p>Filtrér, download PDF eller send kopi til kunde.</p>

        <div className="row">
          <div className="field">
            <label htmlFor="from">Fra</label>
            <input
              id="from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="to">Til</label>
            <input
              id="to"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="customer">Kunde</label>
          <select
            id="customer"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
          >
            <option value="">Alle</option>
            <option value="private">Privat have</option>
            {state.customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn btn-primary btn-block"
          type="button"
          onClick={exportPdf}
          disabled={filtered.length === 0}
        >
          Download PDF ({filtered.length})
        </button>
        {error ? <p className="error">{error}</p> : null}
      </div>

      <div className="panel stack">
        <h2>Behandlinger</h2>
        {filtered.length === 0 ? (
          <div className="empty">Ingen logs i perioden.</div>
        ) : (
          <div className="list">
            {filtered.map((log) => {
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
                      {SURFACE_LABELS[log.surface]}
                    </div>
                    <div className="meta">
                      {customer?.name ?? "Privat have"} · {product?.name} ·{" "}
                      {log.doseValue} {log.doseUnit}
                    </div>
                  </div>
                  <div className="stack" style={{ gap: 6 }}>
                    {customer && customer.type !== "private" ? (
                      <button
                        className="btn btn-secondary"
                        type="button"
                        onClick={() => sendOne(log.id)}
                      >
                        {log.copySentAt ? "Send igen" : "Send kopi"}
                      </button>
                    ) : null}
                    {canDelete(log.date) ? (
                      <button
                        className="btn btn-danger"
                        type="button"
                        onClick={() => deleteLog(log.id)}
                      >
                        Slet
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function JournalPage() {
  return (
    <RequireAuth>
      <JournalContent />
    </RequireAuth>
  );
}
