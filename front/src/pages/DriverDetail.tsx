import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

type DriverLog = {
  time: string;
  event: string;
};

type Vehicle = {
  id: number;
  name: string;
  gps: { lat: number; lng: number };
  currentWeight: number;
  capacityWeight: number;
  currentVolume: number;
  capacityVolume: number;
};

type Driver = {
  id: string;
  name: string;
  status: string;
  start: string;
  break: boolean;
  hours: number;
  vehicle: Vehicle;
  logs: DriverLog[];
};

export default function DriverDetail() {
  const { id } = useParams<{ id: string }>();
  const [driver, setDriver] = useState<Driver | null>(null);
  const driverId = id ?? "";

useEffect(() => {
  setDriver({
    id: driverId,
    name: "山田太郎",
    status: "稼働中",
    start: "08:30",
    break: false,
    hours: 6.2,
    vehicle: {
      id: 12,
      name: "トラック12号",
      gps: { lat: 31.560, lng: 130.558 },
      currentWeight: 1820,
      capacityWeight: 2000,
      currentVolume: 10.5,
      capacityVolume: 12
    },
    logs: [
      { time: "08:30", event: "出勤" },
      { time: "09:10", event: "運行開始" },
      { time: "12:00", event: "休憩開始" },
      { time: "12:30", event: "休憩終了" }
    ]
  });
}, [driverId]);

  if (!driver) return null;

  const weightRate = Math.round((driver.vehicle.currentWeight / driver.vehicle.capacityWeight) * 100);
  const volumeRate = Math.round((driver.vehicle.currentVolume / driver.vehicle.capacityVolume) * 100);

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>ドライバー詳細：{driver.name}</SectionTitle>

        <Card>
          <CardItem>状態：{driver.status}</CardItem>
          <CardItem>出勤時刻：{driver.start}</CardItem>
          <CardItem>運転時間：{driver.hours} 時間</CardItem>
          <CardItem>休憩中：{driver.break ? "はい" : "いいえ"}</CardItem>
        </Card>

        <Container style={{ marginTop: 20 }}>
          <SectionTitle>担当車両</SectionTitle>
          <Card>
            <CardItem>車両：{driver.vehicle.name}</CardItem>
            <CardItem>積載重量：{driver.vehicle.currentWeight} / {driver.vehicle.capacityWeight} kg（{weightRate}%）</CardItem>
            <CardItem>積載容積：{driver.vehicle.currentVolume} / {driver.vehicle.capacityVolume} ㎥（{volumeRate}%）</CardItem>
          </Card>

          <div style={{ height: 300, background: "#eee", borderRadius: 8, marginTop: 12 }}>
            {/* GoogleMap をここに差し込む */}
          </div>
        </Container>

        <Container style={{ marginTop: 20 }}>
          <SectionTitle>勤務ログ</SectionTitle>
          <Card>
            {driver.logs.map((log, idx) => (
              <CardItem key={idx}>
                {log.time} - {log.event}
              </CardItem>
            ))}
          </Card>
        </Container>
      </Container>
    </div>
  );
}
