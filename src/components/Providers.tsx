"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { AppState, Company, Customer, Product, SprayLog } from "@/lib/types";
import * as store from "@/lib/store";

type StoreApi = {
  state: AppState;
  ready: boolean;
  refresh: () => void;
  login: (email: string) => void;
  logout: () => void;
  setCompany: (company: Company) => void;
  upsertCustomer: (customer: Customer) => void;
  deleteCustomer: (id: string) => void;
  upsertProduct: (product: Product) => void;
  addLog: (log: SprayLog) => void;
  updateLog: (log: SprayLog) => void;
  deleteLog: (id: string) => void;
  markCopySent: (id: string) => void;
};

const Ctx = createContext<StoreApi | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    email: null,
    company: null,
    customers: [],
    products: [],
    logs: [],
  });
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    setState(store.loadState());
  }, []);

  useEffect(() => {
    refresh();
    setReady(true);
  }, [refresh]);

  const api = useMemo<StoreApi>(
    () => ({
      state,
      ready,
      refresh,
      login: (email) => setState(store.login(email)),
      logout: () => setState(store.logout()),
      setCompany: (company) => setState(store.setCompany(company)),
      upsertCustomer: (customer) => setState(store.upsertCustomer(customer)),
      deleteCustomer: (id) => setState(store.deleteCustomer(id)),
      upsertProduct: (product) => setState(store.upsertProduct(product)),
      addLog: (log) => setState(store.addLog(log)),
      updateLog: (log) => setState(store.updateLog(log)),
      deleteLog: (id) => setState(store.deleteLog(id)),
      markCopySent: (id) => setState(store.markCopySent(id)),
    }),
    [state, ready, refresh],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used within Providers");
  return ctx;
}
