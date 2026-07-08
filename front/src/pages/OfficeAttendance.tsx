import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type AttendanceItem = {
  id: number;
  name: string;
  start: string;
  end: string;
  break: string;
  status: string;
};

export default function OfficeAttendance() {
  const [attendance, setAttendance] = useState<AttendanceItem[]>([]);

  useEffect(() => {
    const mock: AttendanceItem[] = [
      { id: 1, name: "山田太郎", start: "09:00", end: "18:00", break: "1h", status: "勤務" },
      { id: 2, name: "佐藤花子", start: "08:30", end: "17:30", break: "1h", status: "勤務" },
      { id: 3, name: "田中一郎", start: "10:00", end: "-", break: "-", status: "出勤中" }
    ];

    setAttendance(mock);
  }, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>勤怠管理</SectionTitle>

      {attendance.map((a) => (
        <Card key={a.id} style={{ marginBottom: 12 }}>
          <CardItem>名前：{a.name}</CardItem>
          <CardItem>出勤：{a.start}</CardItem>
          <CardItem>退勤：{a.end}</CardItem>
          <CardItem>休憩：{a.break}</CardItem>
          <CardItem>状態：{a.status}</CardItem>

          <CardItem>
            <button
              onClick={() => (window.location.href = `/office/attendance/${a.id}`)}
              style={{ padding: "6px 12px" }}
            >
              詳細を見る
            </button>
          </CardItem>
        </Card>
      ))}

      <Card style={{ marginTop: 20 }}>
        <button
          onClick={() => (window.location.href = "/office/attendance/new")}
          style={{
            padding: "12px",
            width: "100%",
            fontSize: "16px",
            fontWeight: 600,
            background: "#0077cc",
            color: "white",
            borderRadius: "8px"
          }}
        >
          ＋ 新規勤怠登録
        </button>
      </Card>
    </Container>
  );
}
