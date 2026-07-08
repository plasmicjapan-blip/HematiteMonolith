import { useState } from "react";

export default function CreateCollection({ onCreated }:any) {
  const [name, setName] = useState("");

  async function submit() {
    await fetch("http://localhost:5050/db/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });

    setName("");
    onCreated();
  }

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>📁 新しいコレクションを作る</h3>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="例: users"
        style={{ width: 200 }}
      />
      <button onClick={submit} style={{ marginLeft: 10 }}>作成</button>
    </div>
  );
}