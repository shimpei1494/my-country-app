// src/config/countryConfig.ts
import type { Country } from "../env";

export type CountryConfig = {
  country: Country;
  labels: {
    appTitle: string;
    welcomeMessage: string;
  };
  theme: {
    primaryColor: string;
  };
  features: {
    showTaxNotice: boolean;
    enableCampaignBanner: boolean;
  };
};

const COUNTRY_CONFIGS: Record<Country, CountryConfig> = {
  JP: {
    country: "JP",
    labels: {
      appTitle: "日本向けサイト",
      welcomeMessage: "ようこそ",
    },
    theme: {
      primaryColor: "#ff6600",
    },
    features: {
      showTaxNotice: true,
      enableCampaignBanner: true,
    },
  },
  US: {
    country: "US",
    labels: {
      appTitle: "US Site",
      welcomeMessage: "Welcome",
    },
    theme: {
      primaryColor: "#0033cc",
    },
    features: {
      showTaxNotice: false,
      enableCampaignBanner: false,
    },
  },
  FR: {
    country: "FR",
    labels: {
      appTitle: "Site Français",
      welcomeMessage: "Bienvenue",
    },
    theme: {
      primaryColor: "#0055a4",
    },
    features: {
      showTaxNotice: true,
      enableCampaignBanner: false,
    },
  },
};

export function getCountryConfig(country: Country): CountryConfig {
  return COUNTRY_CONFIGS[country];
}
