
export default function Modal({ open, onClose, children }:any) {
  if (!open) return null;

  return (
    <>
      {/* 背景オーバーレイ */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.3)",
          zIndex: 998,
        }}
      />

      {/* 中央ウインドウ */}
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "90%",
          maxWidth: "700px",
          height: "80vh",
          background: "#fff",
          borderRadius: "10px",
          padding: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          zIndex: 999,
          overflowY: "auto",
        }}
      >
        {/* 固定ヘッダー（×ボタン） */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1000,
            background: "#c4c3c38a",
            paddingBottom: "10px",
          }}
        >
          <div
            onClick={onClose}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "32px",
              height: "32px",
              background: "#e73c3c",
              borderRadius: "6px",
              color: "#fff",
              fontWeight: "bold",
              fontSize: "20px",
              cursor: "pointer",
              userSelect: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#c62828")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#e73c3c")}
          >
            ✕
          </div>
        </div>

        {/* モーダルの中身 */}
        {children}
      </div>
    </>
  );
}