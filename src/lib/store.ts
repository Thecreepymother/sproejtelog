"use client";

import { SEED_PRODUCTS } from "./seed";
import { ADMIN_EMAIL, ADMIN_PASSWORD } from "./types";
import type { AppState, Company, Customer, Product, SprayLog } from "./types";

const STORAGE_KEY = "sproejtelog-v1";

const ADMIN_COMPANY: Company = {
  name: "SprøjteLog Admin",
  cvr: "00000000",
};

function emptyState(): AppState {
  return {
    email: null,
    isAdmin: false,
    company: null,
    customers: [],
    products: [...SEED_PRODUCTS],
    logs: [],
  };
}

export function loadState(): AppState {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const email = parsed.email ?? null;
    const isAdmin =
      Boolean(parsed.isAdmin) ||
      (email !== null && email.toLowerCase() === ADMIN_EMAIL);
    return {
      ...emptyState(),
      ...parsed,
      email,
      isAdmin,
      products: parsed.products?.length ? parsed.products : [...SEED_PRODUCTS],
    };
  } catch {
    return emptyState();
  }
}

export function saveState(state: AppState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function uid(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export function isAdminEmail(email: string) {
  return email.trim().toLowerCase() === ADMIN_EMAIL;
}

/** Returns error message or null on success. */
export function login(
  email: string,
  password?: string,
): { state: AppState; error: string | null } {
  const clean = email.trim().toLowerCase();
  if (isAdminEmail(clean)) {
    if (password !== ADMIN_PASSWORD) {
      return { state: loadState(), error: "Forkert admin-adgangskode" };
    }
    const state = loadState();
    state.email = clean;
    state.isAdmin = true;
    if (!state.company) state.company = { ...ADMIN_COMPANY };
    saveState(state);
    return { state, error: null };
  }

  const state = loadState();
  state.email = clean;
  state.isAdmin = false;
  saveState(state);
  return { state, error: null };
}

export function logout(): AppState {
  const state = loadState();
  state.email = null;
  state.isAdmin = false;
  saveState(state);
  return state;
}

export function setCompany(company: Company): AppState {
  const state = loadState();
  state.company = company;
  saveState(state);
  return state;
}

export function upsertCustomer(customer: Customer): AppState {
  const state = loadState();
  const i = state.customers.findIndex((c) => c.id === customer.id);
  if (i >= 0) state.customers[i] = customer;
  else state.customers.unshift(customer);
  saveState(state);
  return state;
}

export function deleteCustomer(id: string): AppState {
  const state = loadState();
  state.customers = state.customers.filter((c) => c.id !== id);
  saveState(state);
  return state;
}

export function upsertProduct(product: Product): AppState {
  const state = loadState();
  const i = state.products.findIndex((p) => p.id === product.id);
  if (i >= 0) state.products[i] = product;
  else state.products.unshift(product);
  saveState(state);
  return state;
}

export function deleteProduct(id: string): AppState {
  const state = loadState();
  state.products = state.products.filter((p) => p.id !== id);
  saveState(state);
  return state;
}

export function resetProductsToSeed(): AppState {
  const state = loadState();
  state.products = [...SEED_PRODUCTS];
  saveState(state);
  return state;
}

export function clearDemoData(): AppState {
  const state = loadState();
  state.customers = [];
  state.logs = [];
  state.products = [...SEED_PRODUCTS];
  saveState(state);
  return state;
}

export function exportAllData(): string {
  const state = loadState();
  return JSON.stringify(state, null, 2);
}

export function addLog(log: SprayLog): AppState {
  const state = loadState();
  state.logs.unshift(log);
  saveState(state);
  return state;
}

export function updateLog(log: SprayLog): AppState {
  const state = loadState();
  const i = state.logs.findIndex((l) => l.id === log.id);
  if (i >= 0) state.logs[i] = log;
  saveState(state);
  return state;
}

export function deleteLog(id: string): AppState {
  const state = loadState();
  state.logs = state.logs.filter((l) => l.id !== id);
  saveState(state);
  return state;
}

export function markCopySent(id: string): AppState {
  const state = loadState();
  const log = state.logs.find((l) => l.id === id);
  if (log) log.copySentAt = new Date().toISOString();
  saveState(state);
  return state;
}

export function recentLocations(limit = 5): string[] {
  const state = loadState();
  const seen = new Set<string>();
  const out: string[] = [];
  for (const log of state.logs) {
    const key = log.location.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(key);
    if (out.length >= limit) break;
  }
  return out;
}
