// src/components/TopPage.tsx
import { labels, features } from "../config";
import { COUNTRY } from "../env";

export const TopPage: React.FC = () => {
  return (
    <main style={{ padding: "16px" }}>
      <p style={{ fontSize: 18 }}>{labels.welcomeMessage}</p>

      {/* 
        【国コードによる分岐の例】
        src/env.ts で定義した COUNTRY 定数を使うだけで
        型安全（スペルミス防止）かつ直感的に分岐できます。
      */}
      {COUNTRY === "US" && (
        <div style={{ background: "#eee", color: "black", padding: 8, marginTop: 16 }}>
          🇺🇸 アメリカのお客様へ: 特別な配送オプションが利用可能です。
        </div>
      )}

      {COUNTRY === "JP" && (
        <div style={{ background: "#ffe", color: "black", padding: 8, marginTop: 16 }}>
          🇯🇵 日本のお客様へ: 代引き決済が利用可能です。
        </div>
      )}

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
