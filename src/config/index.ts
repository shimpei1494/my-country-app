// src/config/index.ts
import { COUNTRY } from "../env";
import { getCountryConfig } from "./countryConfig";

export const countryConfig = getCountryConfig(COUNTRY);

// よく使うものをショートカットとしてエクスポートしておくと便利
export const labels = countryConfig.labels;
export const theme = countryConfig.theme;
export const features = countryConfig.features;
