import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type Route = {
  id: number;
  origin: string;
  destination: string;
  distance: string;
  time: string;
  optimized: boolean;
  vehicle: string;
  driver: string;
};

export default function Routes() {
  const [routes, setRoutes] = useState<Route[]>([]);

  useEffect(() => {
    const mock: Route[] = [
      {
        id: 1,
        origin: "鹿児島市",
        destination: "霧島市",
        distance: "42 km",
        time: "1時間12分",
        optimized: true,
        vehicle: "トラック12号",
        driver: "山田太郎"
      },
      {
        id: 2,
        origin: "鹿児島市",
        destination: "指宿市",
        distance: "49 km",
        time: "1時間30分",
        optimized: false,
        vehicle: "トラック5号",
        driver: "佐藤花子"
      },
      {
        id: 3,
        origin: "鹿児島市内配送",
        destination: "複数地点",
        distance: "18 km",
        time: "2時間10分",
        optimized: true,
        vehicle: "軽バン3号",
        driver: "田中一郎"
      }
    ];

    setRoutes(mock);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>ルート一覧</SectionTitle>

        {routes.map((r) => (
          <Card key={r.id} style={{ marginBottom: 12 }}>
            <CardItem>出発地：{r.origin}</CardItem>
            <CardItem>到着地：{r.destination}</CardItem>
            <CardItem>距離：{r.distance}</CardItem>
            <CardItem>所要時間：{r.time}</CardItem>
            <CardItem>車両：{r.vehicle}</CardItem>
            <CardItem>ドライバー：{r.driver}</CardItem>
            <CardItem>
              ルート最適化：
              {r.optimized ? "✔ 最適化済み" : "未最適化"}
            </CardItem>
          </Card>
        ))}
      </Container>
    </div>
  );
}
