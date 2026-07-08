import { useEffect, useState } from "react";

function CreateCollection({ onCreated }:any) {
  const [name, setName] = useState("");

  async function submit() {
    await fetch("http://localhost:5000/db/create", {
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

function AddDocument({ collection, onAdded }:any) {
  const [name, setName] = useState("");
  const [body, setBody] = useState("");

  async function submit() {
    const doc = {
      name,
      body,
      createdAt: new Date().toISOString()
    };

    const res = await fetch(`http://localhost:5000/db/collections/${collection}`, {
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

export default function DBViewer() {
  const [collections, setCollections] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/db/collections")
      .then(res => res.json())
      .then(setCollections);
  }, []);

  async function loadCollection(name: string) {
    setSelected(name);
    const res = await fetch(`http://localhost:5000/db/collections/${name}`);
    const json = await res.json();
    setData(json);
  }

  // 🔥 追加：削除処理
  async function deleteDoc(collection: string, id: string) {
    await fetch(`http://localhost:5000/db/collections/${collection}/${id}`, {
      method: "DELETE"
    });
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>MongoDB Viewer</h2>

      <h3>📁 Collections</h3>
      <ul>
        {collections.map(c => (
          <li
            key={c}
            onClick={() => loadCollection(c)}
            style={{ cursor: "pointer", marginBottom: 5 }}
          >
            {c}
          </li>
        ))}
      </ul>

      <CreateCollection onCreated={() => {
        fetch("http://localhost:5000/db/collections")
          .then(res => res.json())
          .then(setCollections);
      }} />

      {selected && (
        <>
          <h3>📄 Documents in: {selected}</h3>

          <ul>
            {data.map(doc => (
              <li key={doc._id} style={{ marginBottom: 20 }}>
                <strong>📄 {doc._id}</strong>

                <button
                  onClick={async () => {
                    await deleteDoc(selected, doc._id);
                    loadCollection(selected);
                  }}
                  style={{ marginLeft: 10, color: "red" }}
                >
                  削除
                </button>

                <pre style={{ background: "#eee", padding: 10 }}>
                  {JSON.stringify(doc, null, 2)}
                </pre>
              </li>
            ))}
          </ul>

          <AddDocument
            collection={selected}
            onAdded={() => loadCollection(selected)}
          />
        </>
      )}
    </div>
  );
}