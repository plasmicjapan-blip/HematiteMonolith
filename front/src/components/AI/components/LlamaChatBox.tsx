import { useState } from "react";
import type { CSSProperties } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export default function LlamaChatBox() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: input }]);

    const res = await fetch("http://localhost:5050/api/ai/llama/ask-llama", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: input }),
    });

    const data = await res.json();

    setMessages((prev) => [...prev, { role: "assistant", text: data.output }]);

    setInput("");
  };

  return (
    <div style={containerStyle}>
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
    </div>
  );
}

/* ▼ ここが重要：CSSProperties を明示的に付ける */
const containerStyle: CSSProperties = {
  width: "100%",
  maxWidth: "600px",
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  height: "60vh",
};

const chatWindowStyle: CSSProperties = {
  flex: 1,
  overflowY: "auto",
  padding: "10px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  background: "#fafafa",
};

const messageStyle: CSSProperties = {
  padding: "10px 14px",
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
