import { useState } from "react";
import MapPage from "../../MapPage";

type AddressItem = {
  code: string;
  name: string;
  coord: { lat: number; lon: number };
  postal_code?: string;
};

type AddressResponse = {
  items: AddressItem[];
};

type AddressProps = {
  onSelect: (item: AddressItem) => void;
};

export default function Address({ onSelect }: AddressProps) {
  const [items, setItems] = useState<AddressResponse | null>(null);
  const [address, setAddress] = useState("");
  const [selected, setSelected] = useState<AddressItem | null>(null);
  const [saved, setSaved] = useState(false);

  const load = async () => {
    const res = await fetch(
      `http://localhost:5050/api/address/address?word=${address}`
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
      <label>住所地：</label>
      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        type="text"
      />
      <button onClick={load} style={{ marginLeft: "10px" }}>
        検索する
      </button>

      {items && (
        <div style={{ marginTop: "20px" }}>
          {items.items?.map((item: AddressItem) => (
            <div
              key={item.code}
              onClick={() => {
                setSelected(item);
                onSelect(item);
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
