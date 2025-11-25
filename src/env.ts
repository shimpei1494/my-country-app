// src/env.ts

// サポートしている国コードを定義
const SUPPORTED_COUNTRIES = ["JP", "US", "FR"] as const;

export type Country = (typeof SUPPORTED_COUNTRIES)[number];

function normalizeCountry(raw: string | undefined): Country {
  if (!raw) return "JP"; // デフォルト値（お好みで変更）

  const upper = raw.toUpperCase();

  if (SUPPORTED_COUNTRIES.includes(upper as Country)) {
    return upper as Country;
  }

  console.warn(`Unknown VITE_COUNTRY: ${raw}, fallback to JP`);
  return "JP";
}

const rawCountry = import.meta.env.VITE_COUNTRY;

export const COUNTRY: Country = normalizeCountry(rawCountry);
