import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type DispatchItem = {
  id: number;
  vehicle: string;
  driver: string;
  route: string;
  status: string;
  departure: string;
};

export default function Dispatch() {
  const [dispatchList, setDispatchList] = useState<DispatchItem[]>([]);

  useEffect(() => {
    setDispatchList([
      {
        id: 1,
        vehicle: "トラック 12号",
        driver: "山田太郎",
        route: "鹿児島 → 霧島",
        status: "稼働中",
        departure: "08:30",
      },
      {
        id: 2,
        vehicle: "トラック 5号",
        driver: "佐藤花子",
        route: "鹿児島 → 指宿",
        status: "待機中",
        departure: "未出発",
      },
      {
        id: 3,
        vehicle: "軽バン 3号",
        driver: "田中一郎",
        route: "鹿児島市内配送",
        status: "稼働中",
        departure: "09:10",
      }
    ]);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>配車一覧</SectionTitle>

        {dispatchList.map((d) => (
          <Card key={d.id} style={{ marginBottom: 12 }}>
            <CardItem>車両：{d.vehicle}</CardItem>
            <CardItem>ドライバー：{d.driver}</CardItem>
            <CardItem>ルート：{d.route}</CardItem>
            <CardItem>状態：{d.status}</CardItem>
            <CardItem>出発時刻：{d.departure}</CardItem>
          </Card>
        ))}
      </Container>
    </div>
  );
}
