import { useEffect, useState } from "react";
import api from "../lib/api";

type Note = {
  _id: string;
  title: string;
  body: string;
};

export default function RefoundCommuterPassMemo() {
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const fetchNotes = async () => {
      const res = await api.get("/notes");
      setNotes(res.data);
    };
    fetchNotes();
  }, []);

  const handleSave = async () => {
    if (!title && !text) return;

    const res = await api.post("/notes", {
      title,
      body: text,
    });

    setNotes([res.data, ...notes]);
    setTitle("");
    setText("");
  };

  return (
    <>
      <p>ここに払い戻し計算を出力します。</p>
      <p>必要とされるデータには電車のコードが必要とされます。</p>

      <a href="https://trial.api-service.navitime.biz/...">これが取れるJSON</a>

      <p>説明：</p>

      <input
        type="text"
        placeholder="表題"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />

      <textarea
        value={text}
        placeholder="内容"
        onChange={(e) => setText(e.target.value)}
      />
      <br />

      <button onClick={handleSave}>メモを保存</button>

      <h3>保存されたメモ</h3>

      {notes.length === 0 && <p>まだメモはありません。</p>}

      {notes.map((note) => (
        <div
          key={note._id}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10,
            borderRadius: 4,
          }}
        >
          <strong>{note.title}</strong>
          <p style={{ whiteSpace: "pre-wrap" }}>{note.body}</p>
        </div>
      ))}
    </>
  );
}
