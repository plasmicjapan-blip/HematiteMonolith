import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type DriverTask = {
  vehicle: string;
  cargoCount: number;
  cargoWeight: number;
  cargoVolume: number;
  route: string;
  departure: string;
  notes: string;
};

export default function DriverTasks() {
  const [tasks, setTasks] = useState<DriverTask | null>(null);

  useEffect(() => {
    const mock: DriverTask = {
      vehicle: "トラック12号",
      cargoCount: 14,
      cargoWeight: 1820,
      cargoVolume: 10.5,
      route: "鹿児島 → 霧島",
      departure: "09:00",
      notes: "積載率 91% のため急ブレーキに注意",
    };

    setTasks(mock);
  }, []);

  if (!tasks) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>今日のタスク</SectionTitle>

      <Card>
        <CardItem>車両：{tasks.vehicle}</CardItem>
        <CardItem>荷物数：{tasks.cargoCount} 件</CardItem>
        <CardItem>積載重量：{tasks.cargoWeight} kg</CardItem>
        <CardItem>積載容積：{tasks.cargoVolume} ㎥</CardItem>
        <CardItem>ルート：{tasks.route}</CardItem>
        <CardItem>出発時刻：{tasks.departure}</CardItem>
        <CardItem>注意事項：{tasks.notes}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>ルート地図</SectionTitle>
        <div
          style={{
            height: 300,
            background: "#eee",
            borderRadius: 12,
          }}
        >
          {/* <GoogleMap origin="鹿児島" destination="霧島" /> */}
        </div>
      </Card>
    </Container>
  );
}
