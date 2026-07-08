import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
type Vehicle = {
  id: string | undefined;
  name: string;
  driver: string;
  gps: { lat: number; lng: number };
  capacityWeight: number;
  capacityVolume: number;
  currentWeight: number;
  currentVolume: number;
  status: string;
  runningHours: number;
  break: boolean;
};



export default function VehicleDetail() {
  const { id } = useParams();
const [vehicle, setVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    // 本来は API から取得
    setVehicle({
      id,
      name: "トラック12号",
      driver: "山田太郎",
      gps: { lat: 31.560, lng: 130.558 },
      capacityWeight: 2000,
      capacityVolume: 12,
      currentWeight: 1820,
      currentVolume: 10.5,
      status: "稼働中",
      runningHours: 6.2,
      break: false,
    });
  }, [id]);

  if (!vehicle) return null;

  const weightRate = Math.round((vehicle.currentWeight / vehicle.capacityWeight) * 100);
  const volumeRate = Math.round((vehicle.currentVolume / vehicle.capacityVolume) * 100);

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>車両詳細：{vehicle.name}</SectionTitle>

        <Card>
          <CardItem>ドライバー：{vehicle.driver}</CardItem>
          <CardItem>状態：{vehicle.status}</CardItem>
          <CardItem>運転時間：{vehicle.runningHours} 時間</CardItem>
          <CardItem>休憩中：{vehicle.break ? "はい" : "いいえ"}</CardItem>
        </Card>

        <Card style={{ marginTop: 16 }}>
          <CardItem>積載重量：{vehicle.currentWeight} / {vehicle.capacityWeight} kg（{weightRate}%）</CardItem>
          <CardItem>積載容積：{vehicle.currentVolume} / {vehicle.capacityVolume} ㎥（{volumeRate}%）</CardItem>
        </Card>

        <Container style={{ marginTop: 20 }}>
          <SectionTitle>現在位置（GPS）</SectionTitle>
          <div style={{ height: 300, background: "#eee", borderRadius: 8 }}>
            {/* GoogleMap をここに差し込む */}
          </div>
        </Container>
      </Container>
    </div>
  );
}
