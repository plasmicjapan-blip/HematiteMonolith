import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useState } from "react";

export default function OfficeAttendanceNew() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    start: "",
    end: "",
    break: "",
    memo: ""
  });

const update = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >
) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};


  const save = () => {
    alert("勤怠を登録しました（API接続予定）");
  };

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>新規勤怠登録</SectionTitle>

      <Card>

        {/* 名前 */}
        <CardItem>
          <label>名前</label>
          <input
            name="name"
            value={form.name}
            onChange={update}
            placeholder="例：山田太郎"
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          />
        </CardItem>

        {/* 日付 */}
        <CardItem>
          <label>日付</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={update}
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          />
        </CardItem>

        {/* 出勤 */}
        <CardItem>
          <label>出勤時間</label>
          <input
            type="time"
            name="start"
            value={form.start}
            onChange={update}
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          />
        </CardItem>

        {/* 退勤 */}
        <CardItem>
          <label>退勤時間</label>
          <input
            type="time"
            name="end"
            value={form.end}
            onChange={update}
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          />
        </CardItem>

        {/* 休憩 */}
        <CardItem>
          <label>休憩時間（分）</label>
          <input
            type="number"
            name="break"
            value={form.break}
            onChange={update}
            placeholder="例：60"
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          />
        </CardItem>

        {/* メモ */}
        <CardItem>
          <label>メモ</label>
          <textarea
            name="memo"
            value={form.memo}
            onChange={update}
            placeholder="遅刻理由・早退理由など"
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc", minHeight: "80px"
            }}
          />
        </CardItem>

        {/* 保存ボタン */}
        <CardItem>
          <button
            onClick={save}
            style={{
              width: "100%", padding: "12px", marginTop: "10px",
              background: "#0077cc", color: "white",
              borderRadius: "8px", fontSize: "16px", fontWeight: 600
            }}
          >
            登録する
          </button>
        </CardItem>

      </Card>
    </Container>
  );
}
