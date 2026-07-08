import { useState, useEffect } from "react";

type EditDocumentProps = {
  collection: string;
  doc: Record<string, any>;
  onUpdated: () => void;
};

type FieldEntry = [string, any];

export default function EditDocument({ collection, doc, onUpdated }: EditDocumentProps) {
  const [fields, setFields] = useState<FieldEntry[]>([]);

  // 初期化
  useEffect(() => {
    const entries: FieldEntry[] = Object.entries(doc).filter(([k]) => k !== "_id");
    setFields(entries);
  }, [doc]);

  // key/value の変更
  function updateField(index: number, newKey: string, newValue: any) {
    setFields((prev) => {
      const copy = [...prev];
      copy[index] = [newKey, newValue];
      return copy;
    });
  }

  async function save() {
    const original = Object.entries(doc).filter(([k]) => k !== "_id");

    const updates: Record<string, any> = {};
    const renames: Record<string, string> = {};

    fields.forEach(([newKey, newValue], i) => {
      const [oldKey] = original[i];

      if (oldKey !== newKey) {
        renames[oldKey] = newKey; // key が変わった
      }
      updates[newKey] = newValue; // value 更新
    });

    // 1. rename（key変更）
    if (Object.keys(renames).length > 0) {
      await fetch(
        `http://localhost:5050/db/collections/${collection}/${doc._id}/rename`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(renames),
        }
      );
    }

    // 2. value 更新
    await fetch(`http://localhost:5050/db/collections/${collection}/${doc._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });

    onUpdated();
  }

  return (
    <div style={{ padding: 10, border: "1px solid #ccc", marginTop: 10 }}>
      <h4>✏️ フィールド編集（key も value も変更可能）</h4>

      {fields.map(([key, value], i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <input
            value={key}
            onChange={(e) => updateField(i, e.target.value, value)}
            style={{ width: 120, marginRight: 10 }}
          />
          <input
            value={value}
            onChange={(e) => updateField(i, key, e.target.value)}
            style={{ width: 200 }}
          />
        </div>
      ))}

      <button onClick={save}>保存</button>
    </div>
  );
}
