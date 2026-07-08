import {useState} from "react"
export default function UpdateField({ collection, id, onUpdated }:any) {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  async function submit() {
    if (!key) return alert("項目名を入力してください");

    await fetch(`http://localhost:5050/db/collections/${collection}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [key]: value })
    });

    setKey("");
    setValue("");
    onUpdated();
  }

  return (
    <div style={{ marginTop: 10, padding: 10, border: "1px solid #ccc" }}>
      <h4>フィールド追加 / 更新</h4>

      <input
        placeholder="項目名（例: area）"
        value={key}
        onChange={(e) => setKey(e.target.value)}
        style={{ width: 150, marginRight: 10 }}
      />

      <input
        placeholder="値（例: 九州）"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ width: 150, marginRight: 10 }}
      />

      <button onClick={submit}>追加 / 更新</button>
    </div>
  );
}