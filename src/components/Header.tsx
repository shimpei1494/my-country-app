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
