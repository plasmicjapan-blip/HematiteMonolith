import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type HistoryItem = {
  date: string;
  route: string;
  distance: string;
  time: string;
  vehicle: string;
};

export default function DriverHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const mock: HistoryItem[] = [
      {
        date: "2026-07-05",
        route: "鹿児島 → 霧島",
        distance: "42km",
        time: "1時間12分",
        vehicle: "トラック12号",
      },
      {
        date: "2026-07-04",
        route: "鹿児島 → 指宿",
        distance: "49km",
        time: "1時間30分",
        vehicle: "トラック5号",
      },
      {
        date: "2026-07-03",
        route: "鹿児島市内配送",
        distance: "18km",
        time: "2時間10分",
        vehicle: "軽バン3号",
      },
    ];

    setHistory(mock);
  }, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>運行履歴</SectionTitle>

      {history.map((h, idx) => (
        <Card key={idx} style={{ marginBottom: 12 }}>
          <CardItem>日付：{h.date}</CardItem>
          <CardItem>ルート：{h.route}</CardItem>
          <CardItem>距離：{h.distance}</CardItem>
          <CardItem>時間：{h.time}</CardItem>
          <CardItem>車両：{h.vehicle}</CardItem>
        </Card>
      ))}
    </Container>
  );
}
