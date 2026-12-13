export type CustomerType = "municipality" | "business" | "private";

export type Surface =
  | "graesplaene"
  | "befaestet"
  | "fortov"
  | "boldbane"
  | "natur"
  | "andet";

export type AreaUnit = "m2" | "ha";

export type DoseUnit = "ml/m2" | "l/ha" | "g/m2" | "kg/ha" | "stk/m2" | "stk/ha";

export interface Company {
  name: string;
  cvr: string;
}

export interface Customer {
  id: string;
  name: string;
  cvr?: string;
  email?: string;
  type: CustomerType;
}

export interface Product {
  id: string;
  name: string;
  regNr: string;
  defaultDose?: number;
  defaultUnit?: DoseUnit;
  beeHazard?: boolean;
}

export interface SprayLog {
  id: string;
  customerId?: string;
  location: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM
  areaValue: number;
  areaUnit: AreaUnit;
  surface: Surface;
  productId: string;
  doseValue: number;
  doseUnit: DoseUnit;
  copySentAt?: string;
  createdAt: string;
}

export interface AppState {
  email: string | null;
  isAdmin: boolean;
  company: Company | null;
  customers: Customer[];
  products: Product[];
  logs: SprayLog[];
}

export const SURFACE_LABELS: Record<Surface, string> = {
  graesplaene: "Græsplæne",
  befaestet: "Befæstet areal",
  fortov: "Fortov",
  boldbane: "Boldbane",
  natur: "Naturareal",
  andet: "Andet",
};

export const CUSTOMER_TYPE_LABELS: Record<CustomerType, string> = {
  municipality: "Kommune",
  business: "Virksomhed",
  private: "Privat have",
};

/** Built-in admin for MVP (localStorage only). */
export const ADMIN_EMAIL = "admin@sproejtelog.dk";
export const ADMIN_PASSWORD = "admin123";
