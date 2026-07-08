import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useState } from "react";

export default function ReservationNew() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    room: "",
    date: "",
    nights: 1,
    options: [],
  });

  const update = (e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = () => {
    alert("予約を保存しました（API接続予定）");
  };

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>新規予約作成</SectionTitle>

      <Card>

        {/* 顧客名 */}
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

        {/* 電話 */}
        <CardItem>
          <label>電話番号</label>
          <input
            name="phone"
            value={form.phone}
            onChange={update}
            placeholder="090-xxxx-xxxx"
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          />
        </CardItem>

        {/* Email */}
        <CardItem>
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={update}
            placeholder="example@mail.com"
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          />
        </CardItem>

        {/* 部屋選択 */}
        <CardItem>
          <label>部屋</label>
          <select
            name="room"
            value={form.room}
            onChange={update}
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
            }}
          >
            <option value="">選択してください</option>
            <option value="和室A">和室A</option>
            <option value="洋室B">洋室B</option>
            <option value="大広間">大広間</option>
          </select>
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

        {/* 泊数 */}
        <CardItem>
          <label>泊数</label>
          <input
            type="number"
            name="nights"
            value={form.nights}
            onChange={update}
            min={1}
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", border: "1px solid #ccc"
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
            保存する
          </button>
        </CardItem>

      </Card>
    </Container>
  );
}
