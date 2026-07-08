import {useState} from "react"
export default function AddDocument({ collection, onAdded }:any) {
  const [name, setName] = useState("");
  const [body, setBody] = useState("");

  async function submit() {
    const doc = {
      name,
      body,
      createdAt: new Date().toISOString()
    };

    const res = await fetch(`http://localhost:5050/db/collections/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doc)
    });

    await res.json();
    onAdded();
  }

  return (
    <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc" }}>
      <h4>📄 新しいドキュメントを書く</h4>

      <div style={{ marginBottom: 10 }}>
        <label>名前（ファイル名）:</label><br />
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "300px" }}
        />
      </div>

      <div>
        <label>本文:</label><br />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={10}
          cols={60}
          style={{ fontFamily: "monospace" }}
        />
      </div>

      <button onClick={submit} style={{ marginTop: 10 }}>追加</button>
    </div>
  );
}