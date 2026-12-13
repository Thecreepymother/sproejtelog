"use client";

import { FormEvent, useState } from "react";
import { RequireAuth } from "@/components/RequireAuth";
import { useStore } from "@/components/Providers";
import { uid } from "@/lib/store";
import type { CustomerType } from "@/lib/types";
import { CUSTOMER_TYPE_LABELS } from "@/lib/types";

function CustomersContent() {
  const { state, upsertCustomer, deleteCustomer } = useStore();
  const [name, setName] = useState("");
  const [cvr, setCvr] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState<CustomerType>("municipality");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Skriv kundenavn");
      return;
    }
    if (type !== "private") {
      const clean = cvr.replace(/\s/g, "");
      if (!/^\d{8}$/.test(clean)) {
        setError("CVR skal være 8 cifre for kommune/virksomhed");
        return;
      }
    }
    upsertCustomer({
      id: uid("c"),
      name: name.trim(),
      cvr: type === "private" ? undefined : cvr.replace(/\s/g, ""),
      email: email.trim() || undefined,
      type,
    });
    setName("");
    setCvr("");
    setEmail("");
    setError("");
  }

  return (
    <div className="stack">
      <form className="panel stack" onSubmit={onSubmit}>
        <h1>Kunder</h1>
        <p>Kommuner og virksomheder skal have CVR — og typisk e-mail til kopi.</p>

        <div className="field">
          <label htmlFor="type">Type</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value as CustomerType)}
          >
            <option value="municipality">Kommune</option>
            <option value="business">Virksomhed</option>
            <option value="private">Privat have</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="name">Navn</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarhus Kommune"
            required
          />
        </div>

        {type !== "private" ? (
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
        ) : null}

        <div className="field">
          <label htmlFor="email">E-mail til kopi</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="park@kommune.dk"
          />
        </div>

        {error ? <p className="error">{error}</p> : null}
        <button className="btn btn-primary btn-block" type="submit">
          Tilføj kunde
        </button>
      </form>

      <div className="panel stack">
        <h2>Dine kunder</h2>
        {state.customers.length === 0 ? (
          <div className="empty">Ingen kunder endnu.</div>
        ) : (
          <div className="list">
            {state.customers.map((c) => (
              <div className="list-item" key={c.id}>
                <div>
                  <strong>{c.name}</strong>
                  <div className="meta">
                    {CUSTOMER_TYPE_LABELS[c.type]}
                    {c.cvr ? ` · CVR ${c.cvr}` : ""}
                    {c.email ? ` · ${c.email}` : ""}
                  </div>
                </div>
                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={() => deleteCustomer(c.id)}
                >
                  Slet
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CustomersPage() {
  return (
    <RequireAuth>
      <CustomersContent />
    </RequireAuth>
  );
}
