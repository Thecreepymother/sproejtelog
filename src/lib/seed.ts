import type { Product } from "./types";

/**
 * Almindelige midler til anlægsgartneri.
 * Reg.nr. fra Middeldatabasen / Miljøstyrelsen (tjek altid aktuelt status før brug).
 */
export const SEED_PRODUCTS: Product[] = [
  {
    id: "p-roundup",
    name: "Roundup Flex 500",
    regNr: "18-687",
    defaultDose: 3.6,
    defaultUnit: "l/ha",
  },
  {
    id: "p-glyphomax",
    name: "Glyphomax 480 HL",
    regNr: "756-9",
    defaultDose: 4,
    defaultUnit: "l/ha",
  },
  {
    id: "p-finalsan",
    name: "TopGun Finalsan Koncentrat",
    regNr: "364-12",
    defaultDose: 10,
    defaultUnit: "ml/m2",
  },
  {
    id: "p-katoun",
    name: "Katoun Gold",
    regNr: "631-17",
    defaultDose: 8,
    defaultUnit: "ml/m2",
  },
  {
    id: "p-beloukha",
    name: "Beloukha",
    regNr: "631-15",
    defaultDose: 16,
    defaultUnit: "l/ha",
  },
  {
    id: "p-powermax",
    name: "Roundup PowerMax XXL",
    regNr: "18-684",
    defaultDose: 2,
    defaultUnit: "kg/ha",
  },
  {
    id: "p-lamdex",
    name: "Lamdex",
    regNr: "396-77",
    defaultDose: 0.2,
    defaultUnit: "kg/ha",
    beeHazard: true,
  },
  {
    id: "p-kaiso",
    name: "Kaiso Sorbie",
    regNr: "347-25",
    defaultDose: 0.15,
    defaultUnit: "kg/ha",
    beeHazard: true,
  },
];
