"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RequireAuth } from "@/components/RequireAuth";
import { useStore } from "@/components/Providers";
import { recentLocations, uid } from "@/lib/store";
import { mailtoCopy } from "@/lib/pdf";
import type { AreaUnit, DoseUnit, SprayLog, Surface } from "@/lib/types";
import { SURFACE_LABELS } from "@/lib/types";

const surfaces = Object.keys(SURFACE_LABELS) as Surface[];
const doseUnits: DoseUnit[] = [
  "ml/m2",
  "l/ha",
  "g/m2",
  "kg/ha",
  "stk/m2",
  "stk/ha",
];

function NewSprayContent() {
  const { state, addLog, upsertProduct, markCopySent } = useStore();
  const router = useRouter();

  const [customerId, setCustomerId] = useState("");
  const [location, setLocation] = useState("");
  const [surface, setSurface] = useState<Surface>("graesplaene");
  const [areaValue, setAreaValue] = useState("200");
  const [areaUnit, setAreaUnit] = useState<AreaUnit>("m2");
  const [productId, setProductId] = useState(state.products[0]?.id ?? "");
  const [doseValue, setDoseValue] = useState(
    String(state.products[0]?.defaultDose ?? ""),
  );
  const [doseUnit, setDoseUnit] = useState<DoseUnit>(
    state.products[0]?.defaultUnit ?? "ml/m2",
  );
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("");
  const [newProductName, setNewProductName] = useState("");
  const [newProductReg, setNewProductReg] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<SprayLog | null>(null);

  const locations = useMemo(() => recentLocations(5), [state.logs]);
  const selectedProduct = state.products.find((p) => p.id === productId);
  const needsTime = Boolean(selectedProduct?.beeHazard);

  function onProductChange(id: string) {
    setProductId(id);
    const p = state.products.find((x) => x.id === id);
    if (p?.defaultDose != null) setDoseValue(String(p.defaultDose));
    if (p?.defaultUnit) setDoseUnit(p.defaultUnit);
  }

  function addCustomProduct() {
    if (!newProductName.trim() || !newProductReg.trim()) {
      setError("Udfyld produktnavn og reg.-nr.");
      return;
    }
    const product = {
      id: uid("p"),
      name: newProductName.trim(),
      regNr: newProductReg.trim(),
      defaultDose: Number(doseValue) || undefined,
      defaultUnit: doseUnit,
    };
    upsertProduct(product);
    setProductId(product.id);
    setNewProductName("");
    setNewProductReg("");
    setError("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!location.trim()) {
      setError("Lokation mangler");
      return;
    }
    if (!productId) {
      setError("Vælg produkt");
      return;
    }
    const area = Number(areaValue.replace(",", "."));
    const dose = Number(doseValue.replace(",", "."));
    if (!Number.isFinite(area) || area <= 0) {
      setError("Ugyldigt areal");
      return;
    }
    if (!Number.isFinite(dose) || dose <= 0) {
      setError("Ugyldig dosis");
      return;
    }
    if (needsTime && !time) {
      setError("Klokkeslæt kræves for midler farlige for bier");
      return;
    }

    const log: SprayLog = {
      id: uid("log"),
      customerId: customerId || undefined,
      location: location.trim(),
      date,
      time: time || undefined,
      areaValue: area,
      areaUnit,
      surface,
      productId,
      doseValue: dose,
      doseUnit,
      createdAt: new Date().toISOString(),
    };

    addLog(log);
    setSaved(log);
  }

  function sendCopy() {
    if (!saved) return;
    const href = mailtoCopy(state, saved);
    markCopySent(saved.id);
    if (href) window.location.href = href;
    router.push("/app");
  }

  if (saved) {
    const customer = saved.customerId
      ? state.customers.find((c) => c.id === saved.customerId)
      : undefined;
    const needsCopy = customer && customer.type !== "private";

    return (
      <div className="panel stack">
        <h1>Gemt</h1>
        <p>
          {needsCopy
            ? "Send kopi til kunden nu (krav for kommune/virksomhed)."
            : "Privat have — kopi er ikke lovpligtig."}
        </p>
        {needsCopy ? (
          <button className="btn btn-primary btn-block" type="button" onClick={sendCopy}>
            Send kopi via e-mail
          </button>
        ) : null}
        <button
          className="btn btn-secondary btn-block"
          type="button"
          onClick={() => router.push("/app")}
        >
          Tilbage til hjem
        </button>
      </div>
    );
  }

  return (
    <form className="panel stack" onSubmit={onSubmit}>
      <h1>Ny sprøjtning</h1>
      <p>Udfyld felterne — det tager typisk under et minut.</p>

      <div className="field">
        <label htmlFor="customer">Kunde</label>
        <select
          id="customer"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        >
          <option value="">Privat have — ingen kopi</option>
          {state.customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} (
              {c.type === "municipality"
                ? "kommune"
                : c.type === "business"
                  ? "virksomhed"
                  : "privat"}
              )
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="location">Lokation</label>
        <input
          id="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Parknavn, adresse eller vejstrækning"
          required
        />
      </div>

      {locations.length > 0 ? (
        <div className="chips">
          {locations.map((loc) => (
            <button
              key={loc}
              type="button"
              className={`chip ${location === loc ? "active" : ""}`}
              onClick={() => setLocation(loc)}
            >
              {loc}
            </button>
          ))}
        </div>
      ) : null}

      <div>
        <div className="field" style={{ marginBottom: 8 }}>
          <label>Overflade</label>
        </div>
        <div className="chips">
          {surfaces.map((s) => (
            <button
              key={s}
              type="button"
              className={`chip ${surface === s ? "active" : ""}`}
              onClick={() => setSurface(s)}
            >
              {SURFACE_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="area">Areal</label>
          <input
            id="area"
            inputMode="decimal"
            value={areaValue}
            onChange={(e) => setAreaValue(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="areaUnit">Enhed</label>
          <select
            id="areaUnit"
            value={areaUnit}
            onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
          >
            <option value="m2">m²</option>
            <option value="ha">ha</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="product">Produkt</label>
        <select
          id="product"
          value={productId}
          onChange={(e) => onProductChange(e.target.value)}
          required
        >
          {state.products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.regNr})
              {p.beeHazard ? " · bier" : ""}
            </option>
          ))}
        </select>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="newName">Eller tilføj produkt</label>
          <input
            id="newName"
            value={newProductName}
            onChange={(e) => setNewProductName(e.target.value)}
            placeholder="Produktnavn"
          />
        </div>
        <div className="field">
          <label htmlFor="newReg">Reg.-nr.</label>
          <input
            id="newReg"
            value={newProductReg}
            onChange={(e) => setNewProductReg(e.target.value)}
            placeholder="18-123"
          />
        </div>
      </div>
      <button className="btn btn-ghost" type="button" onClick={addCustomProduct}>
        Gem produkt
      </button>

      <div className="row">
        <div className="field">
          <label htmlFor="dose">Dosis</label>
          <input
            id="dose"
            inputMode="decimal"
            value={doseValue}
            onChange={(e) => setDoseValue(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="doseUnit">Enhed</label>
          <select
            id="doseUnit"
            value={doseUnit}
            onChange={(e) => setDoseUnit(e.target.value as DoseUnit)}
          >
            {doseUnits.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="date">Dato</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="time">
            Klokkeslæt{needsTime ? " (påkrævet)" : " (valgfrit)"}
          </label>
          <input
            id="time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required={needsTime}
          />
        </div>
      </div>

      {error ? <p className="error">{error}</p> : null}

      <button className="btn btn-primary btn-block" type="submit">
        Gem sprøjtning
      </button>
    </form>
  );
}

export default function NewSprayPage() {
  return (
    <RequireAuth>
      <NewSprayContent />
    </RequireAuth>
  );
}
