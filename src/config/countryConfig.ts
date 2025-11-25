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

const JP_CONFIG: CountryConfig = {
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
};

const US_CONFIG: CountryConfig = {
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
};

const FR_CONFIG: CountryConfig = {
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
};

// import.meta.env.VITE_COUNTRY を直接参照して分岐することで、
// ビルド時に不要な国の設定が Tree Shaking (Dead Code Elimination) されるようにする
export const activeConfig: CountryConfig = (() => {
  switch (import.meta.env.VITE_COUNTRY) {
    case "US":
      return US_CONFIG;
    case "FR":
      return FR_CONFIG;
    case "JP":
    default:
      return JP_CONFIG;
  }
})();

