// src/config/index.ts
import { activeConfig } from "./countryConfig";

export const countryConfig = activeConfig;

// よく使うものをショートカットとしてエクスポートしておくと便利
export const labels = countryConfig.labels;
export const theme = countryConfig.theme;
export const features = countryConfig.features;
