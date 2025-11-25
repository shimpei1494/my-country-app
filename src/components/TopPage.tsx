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
