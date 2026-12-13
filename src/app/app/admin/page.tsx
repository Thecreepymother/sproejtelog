"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RequireAuth } from "@/components/RequireAuth";
import { useStore } from "@/components/Providers";
import { uid } from "@/lib/store";
import type { Product } from "@/lib/types";

function AdminContent() {
  const {
    state,
    upsertProduct,
    deleteProduct,
    resetProductsToSeed,
    clearDemoData,
    exportAllData,
  } = useStore();
  const router = useRouter();

  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [regNr, setRegNr] = useState("");
  const [beeHazard, setBeeHazard] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!state.isAdmin) router.replace("/app");
  }, [state.isAdmin, router]);

  if (!state.isAdmin) {
    return <p className="muted">Kun for admin…</p>;
  }

  function startEdit(product: Product) {
    setEditId(product.id);
    setName(product.name);
    setRegNr(product.regNr);
    setBeeHazard(Boolean(product.beeHazard));
    setError("");
    setMessage("");
  }

  function startNew() {
    setEditId("new");
    setName("");
    setRegNr("");
    setBeeHazard(false);
    setError("");
    setMessage("");
  }

  function cancelEdit() {
    setEditId(null);
    setName("");
    setRegNr("");
    setBeeHazard(false);
    setError("");
  }

  function onSaveProduct(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Skriv produktnavn");
      return;
    }
    if (regNr.trim().length < 2) {
      setError("Skriv reg.-nr.");
      return;
    }
    const existing =
      editId && editId !== "new"
        ? state.products.find((p) => p.id === editId)
        : undefined;
    upsertProduct({
      id: existing?.id ?? uid("p"),
      name: name.trim(),
      regNr: regNr.trim(),
      defaultDose: existing?.defaultDose,
      defaultUnit: existing?.defaultUnit,
      beeHazard: beeHazard || undefined,
    });
    setMessage(existing ? "Produkt opdateret" : "Produkt tilføjet");
    cancelEdit();
  }

  function onDeleteProduct(id: string, productName: string) {
    if (!window.confirm(`Slet produktet "${productName}"?`)) return;
    deleteProduct(id);
    if (editId === id) cancelEdit();
    setMessage("Produkt slettet");
  }

  function onResetSeed() {
    if (!window.confirm("Nulstil produktlisten til seedede midler?")) return;
    resetProductsToSeed();
    cancelEdit();
    setMessage("Produkter nulstillet til seed");
  }

  function onClearDemo() {
    if (
      !window.confirm(
        "Ryd alle kunder og logs, og nulstil produkter til seed? Dette kan ikke fortrydes.",
      )
    ) {
      return;
    }
    clearDemoData();
    cancelEdit();
    setMessage("Demo-data ryddet");
  }

  function onExport() {
    const json = exportAllData();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sproejtelog-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("JSON eksporteret");
  }

  return (
    <div className="stack">
      <div className="panel hero-panel stack">
        <h1>Admin</h1>
        <p>Oversigt og vedligeholdelse af data på denne enhed.</p>
        {message ? <p className="badge">{message}</p> : null}
      </div>

      <div className="panel stack">
        <h2>Oversigt</h2>
        <div className="row">
          <div className="stat">
            <strong>{state.logs.length}</strong>
            <span className="meta">Logs</span>
          </div>
          <div className="stat">
            <strong>{state.customers.length}</strong>
            <span className="meta">Kunder</span>
          </div>
          <div className="stat">
            <strong>{state.products.length}</strong>
            <span className="meta">Produkter</span>
          </div>
        </div>
      </div>

      <div className="panel stack">
        <h2>Firma</h2>
        {state.company ? (
          <>
            <div className="meta">Navn</div>
            <strong>{state.company.name}</strong>
            <div className="meta">CVR</div>
            <strong>{state.company.cvr}</strong>
            <div className="meta">E-mail</div>
            <strong>{state.email}</strong>
          </>
        ) : (
          <p className="muted">Ingen firmainfo</p>
        )}
      </div>

      <div className="panel stack">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2>Produkter</h2>
          <button className="btn btn-secondary" type="button" onClick={startNew}>
            + Tilføj
          </button>
        </div>

        {editId ? (
          <form className="stack" onSubmit={onSaveProduct}>
            <div className="field">
              <label htmlFor="prod-name">Navn</label>
              <input
                id="prod-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Katoun Gold"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="prod-reg">Reg.-nr.</label>
              <input
                id="prod-reg"
                value={regNr}
                onChange={(e) => setRegNr(e.target.value)}
                placeholder="631-17"
                required
              />
            </div>
            <label className="check-row">
              <input
                type="checkbox"
                checked={beeHazard}
                onChange={(e) => setBeeHazard(e.target.checked)}
              />
              Bifare
            </label>
            {error ? <p className="error">{error}</p> : null}
            <div className="row">
              <button className="btn btn-primary" type="submit">
                Gem
              </button>
              <button
                className="btn btn-ghost"
                type="button"
                onClick={cancelEdit}
              >
                Annuller
              </button>
            </div>
          </form>
        ) : null}

        <div className="list">
          {state.products.map((product) => (
            <div className="list-item" key={product.id}>
              <div>
                <strong>{product.name}</strong>
                <div className="meta">Reg.-nr. {product.regNr}</div>
                {product.beeHazard ? (
                  <span className="badge warn">Bifare</span>
                ) : null}
              </div>
              <div className="row">
                <button
                  className="btn btn-ghost"
                  type="button"
                  onClick={() => startEdit(product)}
                >
                  Rediger
                </button>
                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={() => onDeleteProduct(product.id, product.name)}
                >
                  Slet
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="btn btn-ghost" type="button" onClick={onResetSeed}>
          Nulstil til seed-produkter
        </button>
      </div>

      <div className="panel stack">
        <h2>Data</h2>
        <p>Eksportér alt som JSON, eller ryd demo-data på denne enhed.</p>
        <button className="btn btn-secondary btn-block" type="button" onClick={onExport}>
          Eksportér JSON
        </button>
        <button className="btn btn-danger btn-block" type="button" onClick={onClearDemo}>
          Ryd demo-data
        </button>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <RequireAuth>
      <AdminContent />
    </RequireAuth>
  );
}
