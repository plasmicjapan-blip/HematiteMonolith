import { useState } from "react";
import {
  LeaderContainer,
  LeaderCard,
  LeaderTitle,
  LeaderTextarea,
  LeaderInput,
  LeaderButton
} from "../Styles/layout";

export default function LeaderSite() {
  // ★ 模擬データ（班長が編集する対象）
  const [notes, setNotes] = useState(
    "強風のため屋外作業に注意。高所作業は職長の指示を待つこと。"
  );

  const [items, setItems] = useState(["ヘルメット", "安全帯", "工具バッグ"]);

  const [danger, setDanger] = useState(
    "足場の一部が不安定。2F 西側の通路は立入禁止。"
  );

  const [newItem, setNewItem] = useState("");

  const handleAddItem = () => {
    if (!newItem.trim()) return;
    setItems([...items, newItem]);
    setNewItem("");
  };

  const handleSave = () => {
    const payload = {
      notes,
      items,
      danger,
    };

    console.log("班長が保存したデータ:", payload);
    alert("保存しました（模擬保存）");
  };

  return (
    <LeaderContainer>
      <h1>班長ページ（現場管理）</h1>

      {/* 注意事項 */}
      <LeaderCard>
        <LeaderTitle>注意事項（班長が編集）</LeaderTitle>
        <LeaderTextarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </LeaderCard>

      {/* 持ち物 */}
      <LeaderCard>
        <LeaderTitle>今日の持ち物（班長が編集）</LeaderTitle>

        <ul>
          {items.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))}
        </ul>

        <LeaderInput
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="持ち物を追加"
        />

        <LeaderButton onClick={handleAddItem}>追加する</LeaderButton>
      </LeaderCard>

      {/* 危険ポイント */}
      <LeaderCard>
        <LeaderTitle>危険ポイント（班長が編集）</LeaderTitle>
        <LeaderTextarea
          value={danger}
          onChange={(e) => setDanger(e.target.value)}
        />
      </LeaderCard>

      <LeaderButton onClick={handleSave}>保存する</LeaderButton>
    </LeaderContainer>
  );
}
