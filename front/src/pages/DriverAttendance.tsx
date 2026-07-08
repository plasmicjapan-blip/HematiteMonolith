import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type Attendance = {
  start: string;
  breakStart: string;
  breakEnd: string;
  end: string;
  drivingHours: number;
  status: string;
};

export default function DriverAttendance() {
  const [attendance, setAttendance] = useState<Attendance | null>(null);

  useEffect(() => {
    setAttendance({
      start: "08:30",
      breakStart: "12:00",
      breakEnd: "12:30",
      end: "17:10",
      drivingHours: 6.2,
      status: "運転中",
    });
  }, []);

  if (!attendance) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>勤怠管理</SectionTitle>

      <Card>
        <CardItem>出勤：{attendance.start}</CardItem>
        <CardItem>休憩開始：{attendance.breakStart}</CardItem>
        <CardItem>休憩終了：{attendance.breakEnd}</CardItem>
        <CardItem>退勤：{attendance.end}</CardItem>
        <CardItem>運転時間：{attendance.drivingHours} 時間</CardItem>
        <CardItem>状態：{attendance.status}</CardItem>
      </Card>
    </Container>
  );
}
