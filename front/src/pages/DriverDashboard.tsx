import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type Attendance = {
  start: string;
  breakStart: string;
  breakEnd: string;
  drivingHours: number;
  status: string;
};

type HistoryItem = {
  date: string;
  route: string;
  distance: string;
};

type DashboardData = {
  vehicle: string;
  cargoCount: number;
  cargoWeight: number;
  cargoVolume: number;
  route: string;
  departure: string;
  notes: string;
  gps: { lat: number; lng: number };
  attendance: Attendance;
  history: HistoryItem[];
};

export default function DriverDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    setData({
      vehicle: "トラック12号",
      cargoCount: 14,
      cargoWeight: 1820,
      cargoVolume: 10.5,
      route: "鹿児島 → 霧島",
      departure: "09:00",
      notes: "積載率 91% のため急ブレーキに注意",
      gps: { lat: 31.560, lng: 130.558 },
      attendance: {
        start: "08:30",
        breakStart: "12:00",
        breakEnd: "12:30",
        drivingHours: 6.2,
        status: "運転中",
      },
      history: [
        { date: "2026-07-05", route: "鹿児島 → 霧島", distance: "42km" },
        { date: "2026-07-04", route: "鹿児島 → 指宿", distance: "49km" },
      ],
    });
  }, []);

  if (!data) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>ドライバー ダッシュボード</SectionTitle>

      <Card>
        <SectionTitle>今日のタスク</SectionTitle>
        <CardItem>車両：{data.vehicle}</CardItem>
        <CardItem>荷物数：{data.cargoCount} 件</CardItem>
        <CardItem>積載重量：{data.cargoWeight} kg</CardItem>
        <CardItem>積載容積：{data.cargoVolume} ㎥</CardItem>
        <CardItem>ルート：{data.route}</CardItem>
        <CardItem>出発時刻：{data.departure}</CardItem>
        <CardItem>注意事項：{data.notes}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>勤怠状況</SectionTitle>
        <CardItem>出勤：{data.attendance.start}</CardItem>
        <CardItem>休憩開始：{data.attendance.breakStart}</CardItem>
        <CardItem>休憩終了：{data.attendance.breakEnd}</CardItem>
        <CardItem>運転時間：{data.attendance.drivingHours} 時間</CardItem>
        <CardItem>状態：{data.attendance.status}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>現在位置（GPS）</SectionTitle>
        <div
          style={{
            height: 300,
            background: "#eee",
            borderRadius: 12,
          }}
        >
          {/* GoogleMap をここに差し込む */}
        </div>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>運行履歴</SectionTitle>
        {data.history.map((h, idx) => (
          <CardItem key={idx}>
            {h.date}：{h.route}（{h.distance}）
          </CardItem>
        ))}
      </Card>
    </Container>
  );
}
