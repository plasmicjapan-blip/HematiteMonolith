import { useState } from "react";

export default function BulkInsert({ collection, onInserted }:any) {
  const [text, setText] = useState("");

  async function submit() {
    if (!text.trim()) return alert("JSON を入力してください");

    let json;
    try {
      json = JSON.parse(text);
    } catch (e) {
      return alert("JSON の形式が正しくありません");
    }

    // items を含む JSON を貼った場合も対応
    if (json.items && Array.isArray(json.items)) {
      json = json.items;
    }

    // 単一オブジェクトなら配列化
    if (!Array.isArray(json)) {
      json = [json];
    }

    const res = await fetch(`http://localhost:5050/db/collections/${collection}/bulk`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(json)
    });

    if (!res.ok) {
      return alert("保存に失敗しました");
    }

    setText("");
    onInserted();
  }

  return (
    <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc" }}>
      <h4>📥 JSON 一括インポート</h4>

      <textarea
        rows={10}
        cols={60}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='例: [{"id":1,"caption":"普通運賃"}, ...]'
      />

      <br />
      <button onClick={submit} style={{ marginTop: 10 }}>
        一括保存
      </button>
    </div>
  );
}