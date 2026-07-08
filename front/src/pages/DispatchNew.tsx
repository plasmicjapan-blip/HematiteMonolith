import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useState } from "react";

export default function DispatchNew() {
  const [form, setForm] = useState({
    vehicle: "",
    driver: "",
    origin: "",
    destination: "",
    departureTime: "",
    cargo: ""
  });

  const handleChange = (   e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("配車登録:", form);
    alert("配車を登録しました！");
  };

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>配車登録</SectionTitle>

        <Card>

          <CardItem>
            <label>車両</label>
            <select name="vehicle" value={form.vehicle} onChange={handleChange}>
              <option value="">選択してください</option>
              <option value="トラック12号">トラック12号</option>
              <option value="トラック5号">トラック5号</option>
              <option value="軽バン3号">軽バン3号</option>
            </select>
          </CardItem>

          <CardItem>
            <label>ドライバー</label>
            <select name="driver" value={form.driver} onChange={handleChange}>
              <option value="">選択してください</option>
              <option value="山田太郎">山田太郎</option>
              <option value="佐藤花子">佐藤花子</option>
              <option value="田中一郎">田中一郎</option>
            </select>
          </CardItem>

          <CardItem>
            <label>出発地</label>
            <input
              type="text"
              name="origin"
              value={form.origin}
              onChange={handleChange}
              placeholder="例：鹿児島市"
            />
          </CardItem>

          <CardItem>
            <label>到着地</label>
            <input
              type="text"
              name="destination"
              value={form.destination}
              onChange={handleChange}
              placeholder="例：霧島市"
            />
          </CardItem>

          <CardItem>
            <label>出発時刻</label>
            <input
              type="time"
              name="departureTime"
              value={form.departureTime}
              onChange={handleChange}
            />
          </CardItem>

          <CardItem>
            <label>荷物（任意）</label>
            <input
              type="text"
              name="cargo"
              value={form.cargo}
              onChange={handleChange}
              placeholder="例：食品・資材など"
            />
          </CardItem>

          <CardItem>
            <button onClick={handleSubmit} style={{ padding: "8px 16px" }}>
              登録する
            </button>
          </CardItem>

        </Card>
      </Container>
    </div>
  );
}
