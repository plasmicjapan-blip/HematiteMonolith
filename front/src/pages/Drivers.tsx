import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type Driver = {
  id: number;
  name: string;
  status: string;
  start: string;
  break: boolean;
  hours: number;
  vehicle: string;
};

export default function Drivers() {
  const [drivers, setDrivers] = useState<Driver[]>([]);

  useEffect(() => {
    const mockDrivers: Driver[] = [
      {
        id: 1,
        name: "山田太郎",
        status: "稼働中",
        start: "08:30",
        break: false,
        hours: 6.2,
        vehicle: "トラック12号",
      },
      {
        id: 2,
        name: "佐藤花子",
        status: "待機中",
        start: "未出勤",
        break: false,
        hours: 0,
        vehicle: "トラック5号",
      },
      {
        id: 3,
        name: "田中一郎",
        status: "稼働中",
        start: "09:10",
        break: true,
        hours: 4.1,
        vehicle: "軽バン3号",
      },
    ];

    setDrivers(mockDrivers);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>ドライバー一覧</SectionTitle>

        {drivers.map((d) => (
          <Card key={d.id} style={{ marginBottom: 12 }}>
            <CardItem>名前：{d.name}</CardItem>
            <CardItem>状態：{d.status}</CardItem>
            <CardItem>担当車両：{d.vehicle}</CardItem>
            <CardItem>出勤時刻：{d.start}</CardItem>
            <CardItem>運転時間：{d.hours} 時間</CardItem>
            <CardItem>休憩中：{d.break ? "はい" : "いいえ"}</CardItem>

            <CardItem>
              <button
                onClick={() => (window.location.href = `/drivers/${d.id}`)}
                style={{ padding: "6px 12px" }}
              >
                詳細を見る
              </button>
            </CardItem>
          </Card>
        ))}
      </Container>
    </div>
  );
}
