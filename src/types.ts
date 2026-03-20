export interface Retailer {
  retailer_key: string;
  name: string;
  retailer_logo_url: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  filters?: {
    health_filters?: HealthFilter[];
  };
}

export type HealthFilter =
  | "ORGANIC"
  | "GLUTEN_FREE"
  | "FAT_FREE"
  | "VEGAN"
  | "KOSHER"
  | "SUGAR_FREE"
  | "LOW_FAT";

export const HEALTH_FILTERS: HealthFilter[] = [
  "ORGANIC",
  "GLUTEN_FREE",
  "FAT_FREE",
  "VEGAN",
  "KOSHER",
  "SUGAR_FREE",
  "LOW_FAT",
];

export const UNITS = [
  "each",
  "lb",
  "oz",
  "cup",
  "gallon",
  "liter",
  "gram",
  "kilogram",
  "bunch",
  "package",
  "can",
  "bag",
];
