import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type ChatMessage = {
  role: string;
  text: string;
  [key: string]: any;
};

type MiniChatBoxProps = {
  onClose: () => void;
};

export default function MiniChatBox({ onClose }: MiniChatBoxProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [target, setTarget] = useState("ai");

  const wsRef = useRef<WebSocket | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  // -----------------------------
  // 初期化 useEffect（async OK）
  // -----------------------------
  useEffect(() => {
    (async () => {
      // sessionId を先に取得
      const sessionId =
          localStorage.getItem("session_id") ?? crypto.randomUUID();
      localStorage.setItem("session_id", sessionId);

      // チャット履歴取得
      const history = await fetch(`/api/chat/history/${sessionId}`).then((r) =>
          r.json()
      );
      setMessages(history);

      // 初回推論（空のメッセージを送る場合）
      await fetch("/api/chat/infer", {
        method: "POST",
        body: JSON.stringify({
          session_id: sessionId,
          prompt: "", // ← message は存在しないので空にする
        }),
      });

      // WebSocket 接続
      const wsUrl = `${import.meta.env.VITE_API_ORIGIN.replace(
          "http",
          "ws"
      )}/api/chat/ws`;

      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          setMessages((prev) => [...prev, parsed]);
        } catch {
          setMessages((prev) => [...prev, { role: "ai", text: event.data }]);
        }
      };
    })();

    return () => wsRef.current?.close();
  }, []);

  // -----------------------------
  // 外側クリックで閉じる
  // -----------------------------
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
        document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  // -----------------------------
  // メッセージ送信
  // -----------------------------
  const sendMessage = () => {
    if (!input.trim()) return;

    const msg = { role: "user", text: input, target };
    setMessages((prev) => [...prev, msg]);

    wsRef.current?.send(JSON.stringify(msg));
    setInput("");
  };

  return (
      <div ref={boxRef} style={containerStyle}>
        <div style={headerStyle}>
          <span>Chat</span>
          <button style={closeBtnStyle} onClick={onClose}>
            ×
          </button>
        </div>

        <div style={chatWindowStyle}>
          {messages.map((msg, i) => (
              <div
                  key={i}
                  style={{
                    ...messageStyle,
                    alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                    background: msg.role === "user" ? "#d1e7ff" : "#e8e8e8",
                  }}
              >
                {msg.text}
              </div>
          ))}
        </div>

        <div style={inputAreaStyle}>
          <input
              style={inputStyle}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="メッセージを入力..."
          />
          <button style={buttonStyle} onClick={sendMessage}>
            送信
          </button>
        </div>

        <select value={target} onChange={(e) => setTarget(e.target.value)}>
          <option value="ai">AI</option>
          <option value="leader">リーダー</option>
          <option value="admin">管理者</option>
        </select>
      </div>
  );
}

/* ▼ CSSProperties に完全準拠したスタイル */
const containerStyle: CSSProperties = {
  width: "340px",
  height: "420px",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  display: "flex",
  flexDirection: "column",
  padding: "10px",
  position: "absolute",
  bottom: "70px",
  right: "10px",
  zIndex: 9999,
};

const headerStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  fontWeight: 600,
  fontSize: "16px",
  marginBottom: "8px",
};

const closeBtnStyle: CSSProperties = {
  background: "none",
  border: "none",
  fontSize: "20px",
  cursor: "pointer",
};

const chatWindowStyle: CSSProperties = {
  flex: 1,
  overflowY: "auto",
  padding: "10px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  background: "#fafafa",
  borderRadius: "8px",
};

const messageStyle: CSSProperties = {
  padding: "8px 12px",
  borderRadius: "12px",
  maxWidth: "80%",
  fontSize: "14px",
  lineHeight: "1.4",
};

const inputAreaStyle: CSSProperties = {
  display: "flex",
  marginTop: "10px",
  gap: "10px",
};

const inputStyle: CSSProperties = {
  flex: 1,
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const buttonStyle: CSSProperties = {
  padding: "10px 16px",
  borderRadius: "8px",
  border: "none",
  background: "#007bff",
  color: "white",
  cursor: "pointer",
};
