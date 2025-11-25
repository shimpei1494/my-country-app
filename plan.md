````markdown
# Vite + React (TypeScript) で VITE_COUNTRY によって見た目や挙動を変える実装例  
（クライアントサイドのみ、Jotai 不使用・静的 config 方式）

このドキュメントは、**そのままコピーしてプロジェクトに貼って使えること**を目的にしています。

- Vite の env (`VITE_COUNTRY`) を使って、ビルド単位で国を固定
- 国ごとの設定は **静的な config モジュール**として実装
- 各コンポーネントからは `config` を import するだけで国別差分を扱える

---

## 0. プロジェクト作成

Vite の React + TypeScript テンプレートを使います。

```bash
# プロジェクト作成（vite@latest）
npm create vite@latest my-country-app -- --template react-ts
cd my-country-app

# 依存インストール
npm install
````

以降、`my-country-app` ディレクトリ内で作業すると想定します。

---

## 1. env ファイルの用意

### 1-1. `.env.development`

開発環境を日本向けとして動かしたい例：

```bash
# .env.development
VITE_COUNTRY=JP
```

### 1-2. `.env.production`

本番用を US 向けとしてビルドしたい例：

```bash
# .env.production
VITE_COUNTRY=US
```

必要に応じて `.env.staging` なども追加できます。

---

## 2. Vite の env 型定義（TypeScript 用）

`src/vite-env.d.ts` を編集（もともとあるファイルに追記しても、置き換えても OK）します。

```ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_COUNTRY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

これで `import.meta.env.VITE_COUNTRY` を参照したときに型チェックが効きます。

---

## 3. env 読み取りヘルパー（国コードの定数化）

`src/env.ts` を新規作成します。

```ts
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
```

ポイント：

* `COUNTRY` は **ビルド時に決まる定数**（Vite が `import.meta.env.VITE_COUNTRY` をリテラルに埋め込む）
* 想定外の値はコンソールに警告を出しつつデフォルト `"JP"` にフォールバック

---

## 4. 国別設定の定義（静的 config）

国ごとの差分（文言・テーマカラー・機能フラグなど）を 1 箇所に集約します。

### 4-1. `src/config/countryConfig.ts`

```ts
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
```

* **国を追加したくなったら**：`SUPPORTED_COUNTRIES` と `COUNTRY_CONFIGS` に 1 エントリ追加すれば OK。
* 「この国だけバナーを出したい」「この国だけ文言変更したい」といった差分もこのファイルに集約できます。

---

## 5. このビルドで使う設定を 1 つだけエクスポート

`src/config/index.ts` を新規作成します。

```ts
// src/config/index.ts
import { COUNTRY } from "../env";
import { getCountryConfig } from "./countryConfig";

export const countryConfig = getCountryConfig(COUNTRY);

// よく使うものをショートカットとしてエクスポートしておくと便利
export const labels = countryConfig.labels;
export const theme = countryConfig.theme;
export const features = countryConfig.features;
```

アプリ側は基本的にこの `config/index.ts` から import するだけにします。

---

## 6. コンポーネント実装例

### 6-1. ヘッダーコンポーネント（国別タイトル・テーマカラー）

`src/components/Header.tsx` を新規作成します。

```tsx
// src/components/Header.tsx
import { labels, theme } from "../config";

export const Header: React.FC = () => {
  return (
    <header
      style={{
        backgroundColor: theme.primaryColor,
        color: "white",
        padding: "8px 16px",
      }}
    >
      <h1>{labels.appTitle}</h1>
    </header>
  );
};
```

### 6-2. トップページコンポーネント（文言と機能フラグ）

`src/components/TopPage.tsx` を新規作成します。

```tsx
// src/components/TopPage.tsx
import { labels, features } from "../config";

export const TopPage: React.FC = () => {
  return (
    <main style={{ padding: "16px" }}>
      <p style={{ fontSize: 18 }}>{labels.welcomeMessage}</p>

      {features.showTaxNotice && (
        <p style={{ fontSize: 12, color: "#666", marginTop: 8 }}>
          ※ 国ごとの税制に関する注意書きが入るイメージです。
        </p>
      )}

      {features.enableCampaignBanner && (
        <div
          style={{
            marginTop: 16,
            border: "1px solid red",
            padding: 8,
            borderRadius: 4,
          }}
        >
          国別キャンペーンバナーをここに表示します。
        </div>
      )}
    </main>
  );
};
```

---

## 7. `App.tsx` と `main.tsx` の修正

### 7-1. `src/App.tsx`

既存の内容を差し替えて構いません。

```tsx
// src/App.tsx
import { Header } from "./components/Header";
import { TopPage } from "./components/TopPage";

function App() {
  return (
    <div>
      <Header />
      <TopPage />
    </div>
  );
}

export default App;
```

### 7-2. `src/main.tsx`

テンプレート生成時の内容そのままで問題なければ、そのまま使えます。確認のため記載しておきます。

```tsx
// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

## 8. 実行・確認方法

### 8-1. 開発モード（`.env.development` の JP が使われる例）

```bash
npm run dev
```

ブラウザで `http://localhost:5173`（ポートは環境により変わる）にアクセスすると：

* タイトルが「日本向けサイト」
* 背景色が `#ff6600`
* 税制の注意書きとキャンペーンバナーが表示

となるはずです。

### 8-2. 本番ビルド（`.env.production` の US が使われる例）

```bash
npm run build
npm run preview
```

`npm run preview` 実行後に案内される URL にアクセスすると：

* タイトルが「US Site」
* 背景色が `#0033cc`
* 税制の注意書きは非表示
* キャンペーンバナーも非表示

というように、**同じコードなのにビルド時の `VITE_COUNTRY` によって見た目が変わる**ことを確認できます。

---

## 9. まとめ

* `VITE_COUNTRY` は **ビルド単位で固定される定数**として扱う
* `env.ts` で env を読み取り、`COUNTRY` を決定
* `countryConfig.ts` で国ごとの設定マップを定義
* `config/index.ts` で「このビルドで使う設定」を 1 つだけエクスポート
* コンポーネントは `config` から import して使うだけ

この構成であれば、

* Jotai や Context を使わずとも国別差分を安全に扱える
* 国を増やす／差分仕様を変更する際の修正箇所が明確（主に `COUNTRY_CONFIGS`）
* ランタイムのオーバーヘッドもほぼゼロに近い

というメリットがあります。

あとはこのままファイルを作成・修正していけば動くはずなので、そのままコピーして使ってください。

```
::contentReference[oaicite:0]{index=0}
```
