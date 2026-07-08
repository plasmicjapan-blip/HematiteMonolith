import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type AttendanceForm = {
  id: string | undefined;
  name: string;
  date: string;
  start: string;
  end: string;
  break: number;
  memo: string;
};

export default function OfficeAttendanceEdit() {
  const { id } = useParams();
  const [form, setForm] = useState<AttendanceForm | null>(null);

  useEffect(() => {
    const mock: AttendanceForm = {
      id,
      name: "山田太郎",
      date: "2026-07-07",
      start: "09:00",
      end: "18:00",
      break: 60,
      memo: "午前中に会議あり"
    };

    setForm(mock);
  }, [id]);

  if (!form) return null;

  const update = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = () => {
    alert("勤怠を更新しました（API接続予定）");
    window.location.href = `/office/attendance/${id}`;
  };

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>勤怠編集</SectionTitle>

      <Card>

        {/* 名前（編集不可） */}
        <CardItem>
          <label>名前</label>
          <input
            value={form.name}
            disabled
            style={{
              width: "100%", padding: "10px", marginTop: "6px",
              borderRadius: "8px", background: "#eee"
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
            保存する
          </button>
        </CardItem>

      </Card>
    </Container>
  );
}
