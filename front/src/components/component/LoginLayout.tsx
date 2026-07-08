import type { ReactNode } from "react";

type LoginLayoutProps = {
  children: ReactNode;
};

export default function LoginLayout({ children }: LoginLayoutProps) {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#f5f7fa",
        overflow: "hidden",
      }}
    >
      {/* TopBar */}
      <div
        style={{
          height: 56,
          background: "#ffffff",
          boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          paddingLeft: 16,
          fontWeight: 600,
          fontSize: 18,
          flexShrink: 0,
        }}
      >
        Clover40 ログイン
      </div>

      {/* 中央 */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "12px",
        }}
      >
        {children}
      </div>

      {/* BottomBar */}
      <div
        style={{
          height: 56,
          background: "#ffffff",
          boxShadow: "0 -2px 4px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          color: "#777",
          flexShrink: 0,
        }}
      >
        © PLASMIC Clover40
      </div>
    </div>
  );
}
