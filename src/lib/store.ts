"use client";

import { SEED_PRODUCTS } from "./seed";
import type { AppState, Company, Customer, Product, SprayLog } from "./types";

const STORAGE_KEY = "sproejtelog-v1";

function emptyState(): AppState {
  return {
    email: null,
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
    const parsed = JSON.parse(raw) as AppState;
    return {
      ...emptyState(),
      ...parsed,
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

export function login(email: string): AppState {
  const state = loadState();
  state.email = email.trim().toLowerCase();
  saveState(state);
  return state;
}

export function logout(): AppState {
  const state = loadState();
  state.email = null;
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
