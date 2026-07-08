import { useState } from "react";
import MapPage from "../MapPage";

type TransportNodeItem = {
  code: string;
  name: string;
  coord: { lat: number; lon: number };
  postal_code?: string;
};

type TransportNodeResponse = {
  items: TransportNodeItem[];
};

type NodeProps = {
  onSelect: (item: TransportNodeItem, items: TransportNodeResponse) => void;
};

export default function TransportNode({ onSelect }: NodeProps) {
  const [items, setItems] = useState<TransportNodeResponse | null>(null);
  const [whereToGo, setWhereToGo] = useState("");
  const [selected, setSelected] = useState<TransportNodeItem | null>(null);
  const [saved, setSaved] = useState(false);

  const load = async () => {
    const res = await fetch(
      `http://localhost:5050/api/address/transport_node?word=${whereToGo}`
    );
    const json = await res.json();
    setItems(json);
  };

  const saveToDB = async () => {
    if (!selected) return;

    const res = await fetch("http://localhost:5050/api/address/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });

    await res.json();
    setSaved(true);
  };

  return (
    <>
      <label>駅又は場所名：</label>
      <input
        value={whereToGo}
        onChange={(e) => setWhereToGo(e.target.value)}
        type="text"
      />
      <button onClick={load} style={{ marginLeft: "10px" }}>
        検索する
      </button>

      {items && (
        <div style={{ marginTop: "20px" }}>
          {items.items?.map((item: TransportNodeItem) => (
            <div
              key={item.code}
              onClick={() => {
                setSelected(item);
                onSelect(item, items); // ★ 正しい引数
              }}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "6px",
                cursor: "pointer",
                background:
                  selected?.code === item.code ? "#e0f7ff" : "white",
              }}
            >
              <h3>{item.name}</h3>
              <MapPage lat={item.coord.lat} lon={item.coord.lon} />

              {item.postal_code && <p>郵便番号: {item.postal_code}</p>}
              <p>緯度: {item.coord.lat}</p>
              <p>経度: {item.coord.lon}</p>
            </div>
          ))}

          {selected && (
            <button
              onClick={saveToDB}
              style={{ marginTop: "20px", padding: "10px 20px" }}
            >
              この住所をDBに保存する
            </button>
          )}

          {saved && (
            <p style={{ background: "#e0f7ff", color: "#08cbfc" }}>
              保存されました
            </p>
          )}
        </div>
      )}
    </>
  );
}
