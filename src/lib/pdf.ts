import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { AppState, SprayLog } from "./types";
import { SURFACE_LABELS } from "./types";

function productName(state: AppState, id: string) {
  return state.products.find((p) => p.id === id)?.name ?? id;
}

function productReg(state: AppState, id: string) {
  return state.products.find((p) => p.id === id)?.regNr ?? "";
}

function customerName(state: AppState, id?: string) {
  if (!id) return "Privat have";
  return state.customers.find((c) => c.id === id)?.name ?? "Ukendt";
}

function customerCvr(state: AppState, id?: string) {
  if (!id) return "";
  return state.customers.find((c) => c.id === id)?.cvr ?? "";
}

export function downloadJournalPdf(
  state: AppState,
  logs: SprayLog[],
  title = "Sprøjtejournal",
) {
  if (!state.company) throw new Error("Virksomhed mangler");

  const doc = new jsPDF({ orientation: "landscape" });
  doc.setFontSize(14);
  doc.text(title, 14, 16);
  doc.setFontSize(10);
  doc.text(`Sprøjtefører: ${state.company.name} · CVR ${state.company.cvr}`, 14, 24);
  doc.text(`Udskrevet: ${new Date().toLocaleDateString("da-DK")}`, 14, 30);
  doc.text("Efter Bilag 7 (anlægsgartner/entreprenør) — Miljøstyrelsen", 14, 36);

  const rows = logs.map((log) => [
    customerCvr(state, log.customerId) || "—",
    customerName(state, log.customerId),
    log.location,
    log.date,
    log.time || "—",
    `${log.areaValue} ${log.areaUnit === "m2" ? "m²" : "ha"}`,
    SURFACE_LABELS[log.surface],
    productName(state, log.productId),
    productReg(state, log.productId),
    `${log.doseValue} ${log.doseUnit}`,
  ]);

  autoTable(doc, {
    startY: 42,
    head: [
      [
        "Kunde CVR",
        "Kunde",
        "Lokation",
        "Dato",
        "Kl.",
        "Areal",
        "Overflade",
        "Produkt",
        "Reg.-nr.",
        "Dosis",
      ],
    ],
    body: rows,
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [34, 90, 58] },
  });

  const name = `sproejtejournal-${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(name);
}

export function mailtoCopy(state: AppState, log: SprayLog) {
  const customer = log.customerId
    ? state.customers.find((c) => c.id === log.customerId)
    : undefined;
  if (!customer?.email) return null;

  const product = state.products.find((p) => p.id === log.productId);
  const subject = encodeURIComponent(
    `Sprøjtejournal — ${log.location} ${log.date}`,
  );
  const body = encodeURIComponent(
    [
      `Hej ${customer.name},`,
      "",
      `Hermed kopi af sprøjtejournal for behandling ${log.date}.`,
      "",
      `Sprøjtefører: ${state.company?.name} (CVR ${state.company?.cvr})`,
      `Lokation: ${log.location}`,
      `Areal: ${log.areaValue} ${log.areaUnit === "m2" ? "m²" : "ha"}`,
      `Overflade: ${SURFACE_LABELS[log.surface]}`,
      `Produkt: ${product?.name ?? ""} (reg. ${product?.regNr ?? ""})`,
      `Dosis: ${log.doseValue} ${log.doseUnit}`,
      log.time ? `Starttid: ${log.time}` : "",
      "",
      "Download også den fulde PDF-journal fra SprøjteLog.",
      "",
      "Med venlig hilsen",
      state.company?.name ?? "",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return `mailto:${customer.email}?subject=${subject}&body=${body}`;
}
