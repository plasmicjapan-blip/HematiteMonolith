import { useState,useEffect } from "react";
import {
  AdminContainer,
  AdminCard,
  AdminTitle,
  AdminTextarea,
  AdminInput,
  AdminButton
} from "../Styles/layout";
type Task = {
  id: number;
  title: string;
  start: number;
  end: number;
};

export default function AdminSite() {
  // ★ 模擬データ（管理者が編集する対象）
  const [siteName, setSiteName] = useState("◯◯ビル 10F");
  const [address, setAddress] = useState("東京都新宿区西新宿2-8-1");

  const [notes, setNotes] = useState(
    "強風のため屋外作業に注意。高所作業は職長の指示を待つこと。"
  );

  const [danger, setDanger] = useState(
    "足場の一部が不安定。2F 西側の通路は立入禁止。"
  );

  const [items, setItems] = useState(["ヘルメット", "安全帯", "工具バッグ"]);
  const [newItem, setNewItem] = useState("");

const [tasks, setTasks] = useState<Task[]>([
  { id: 1, title: "配線チェック", start: 9, end: 11 },
  { id: 2, title: "動作確認", start: 11, end: 13 },
  { id: 3, title: "写真撮影", start: 13, end: 15 },
]);

useEffect(() => {
  setTasks((t) => t);
}, []);
  const handleAddItem = () => {
    if (!newItem.trim()) return;
    setItems([...items, newItem]);
    setNewItem("");
  };

  const handleSave = () => {
    const payload = {
      siteName,
      address,
      notes,
      danger,
      items,
      tasks,
    };

    console.log("管理者が保存したデータ:", payload);
    alert("保存しました（模擬保存）");
  };

  return (
    <AdminContainer>
      <h1>管理者ページ（現場全体管理）</h1>

      {/* 現場情報 */}
      <AdminCard>
        <AdminTitle>現場情報（編集可能）</AdminTitle>

        <AdminInput
          value={siteName}
          onChange={(e) => setSiteName(e.target.value)}
          placeholder="現場名"
        />

        <AdminInput
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="住所"
        />

        <iframe
          width="100%"
          height="250"
          style={{ borderRadius: 12, marginTop: 12 }}
          loading="lazy"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            address
          )}&output=embed`}
        />
      </AdminCard>

      {/* 注意事項 */}
      <AdminCard>
        <AdminTitle>注意事項（管理者が編集）</AdminTitle>
        <AdminTextarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </AdminCard>

      {/* 危険ポイント */}
      <AdminCard>
        <AdminTitle>危険ポイント（管理者が編集）</AdminTitle>
        <AdminTextarea
          value={danger}
          onChange={(e) => setDanger(e.target.value)}
        />
      </AdminCard>

      {/* 持ち物 */}
      <AdminCard>
        <AdminTitle>持ち物（管理者が編集）</AdminTitle>

        <ul>
          {items.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))}
        </ul>

        <AdminInput
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="持ち物を追加"
        />

        <AdminButton onClick={handleAddItem}>追加する</AdminButton>
      </AdminCard>

      {/* 工程表（ガントチャート） */}
      <AdminCard>
        <AdminTitle>工程表（管理者が編集）</AdminTitle>

        {tasks.map((t) => {
          const width = (t.end - t.start) * 10;

          return (
            <div key={t.id} style={{ marginBottom: 20 }}>
              <strong>
                {t.title}（{t.start}:00 - {t.end}:00）
              </strong>

              <div
                style={{
                  height: 24,
                  background: "#00a0a0",
                  width: `${width}%`,
                  borderRadius: 6,
                  marginTop: 6,
                  color: "white",
                  paddingLeft: 8,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                工程
              </div>
            </div>
          );
        })}
      </AdminCard>

      <AdminButton onClick={handleSave}>保存する</AdminButton>
    </AdminContainer>
  );
}
