import type { Product } from "./types";

/** Almindelige midler til anlægsgartneri — placeholder-reg.nr. skal erstattes med aktuelle. */
export const SEED_PRODUCTS: Product[] = [
  {
    id: "p-roundup",
    name: "Roundup Flex",
    regNr: "18-642",
    defaultDose: 3.6,
    defaultUnit: "l/ha",
  },
  {
    id: "p-glyfonova",
    name: "Glyfonova Plus",
    regNr: "18-XXX",
    defaultDose: 4,
    defaultUnit: "l/ha",
  },
  {
    id: "p-finalsan",
    name: "Finalsan",
    regNr: "18-YYY",
    defaultDose: 10,
    defaultUnit: "ml/m2",
  },
  {
    id: "p-katoun",
    name: "Katoun Gold",
    regNr: "18-ZZZ",
    defaultDose: 8,
    defaultUnit: "ml/m2",
  },
  {
    id: "p-beloukha",
    name: "Beloukha",
    regNr: "18-AAA",
    defaultDose: 16,
    defaultUnit: "l/ha",
  },
  {
    id: "p-garlon",
    name: "Garlon Ultra",
    regNr: "18-BBB",
    defaultDose: 2,
    defaultUnit: "l/ha",
  },
  {
    id: "p-lamdex",
    name: "Lamdex",
    regNr: "18-CCC",
    defaultDose: 0.15,
    defaultUnit: "l/ha",
    beeHazard: true,
  },
  {
    id: "p-kaiso",
    name: "Kaiso Sorbie",
    regNr: "18-DDD",
    defaultDose: 0.075,
    defaultUnit: "l/ha",
    beeHazard: true,
  },
];
