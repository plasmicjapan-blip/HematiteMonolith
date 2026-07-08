import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type Attendance = {
  id: string | undefined;
  name: string;
  date: string;
  start: string;
  end: string;
  break: number;
  totalHours: number;
  overtime: number;
  status: string;
  memo: string;
};

export default function OfficeAttendanceDetail() {
  const { id } = useParams();
  const [attendance, setAttendance] = useState<Attendance | null>(null);

  useEffect(() => {
    const mock: Attendance = {
      id,
      name: "山田太郎",
      date: "2026-07-07",
      start: "09:00",
      end: "18:00",
      break: 60,
      totalHours: 8,
      overtime: 1,
      status: "勤務",
      memo: "午前中に会議あり"
    };

    setAttendance(mock);
  }, [id]);

  if (!attendance) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>勤怠詳細</SectionTitle>

      {/* 基本情報 */}
      <Card>
        <SectionTitle>基本情報</SectionTitle>
        <CardItem>名前：{attendance.name}</CardItem>
        <CardItem>日付：{attendance.date}</CardItem>
        <CardItem>状態：{attendance.status}</CardItem>
      </Card>

      {/* 時間情報 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>勤務時間</SectionTitle>
        <CardItem>出勤：{attendance.start}</CardItem>
        <CardItem>退勤：{attendance.end}</CardItem>
        <CardItem>休憩：{attendance.break} 分</CardItem>
        <CardItem>実働：{attendance.totalHours} 時間</CardItem>
        <CardItem>残業：{attendance.overtime} 時間</CardItem>
      </Card>

      {/* メモ */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>メモ</SectionTitle>
        <CardItem>{attendance.memo}</CardItem>
      </Card>

      {/* 編集ボタン */}
      <Card style={{ marginTop: 20 }}>
        <button
          onClick={() =>
            (window.location.href = `/office/attendance/${attendance.id}/edit`)
          }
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
          編集する
        </button>
      </Card>
    </Container>
  );
}
