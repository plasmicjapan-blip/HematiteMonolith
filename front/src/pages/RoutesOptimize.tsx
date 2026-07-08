import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useState } from "react";

type OptimizeResult = {
  distance: string;
  time: string;
  optimized: boolean;
  routePoints: string[];
};

export default function RoutesOptimize() {
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    waypoints: "",
  });

  const [result, setResult] = useState<OptimizeResult | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOptimize = () => {
    const mockResult: OptimizeResult = {
      distance: "42 km",
      time: "1時間12分",
      optimized: true,
      routePoints: ["鹿児島市", "国分", "霧島市"],
    };

    setResult(mockResult);
  };

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>ルート最適化</SectionTitle>

        <Card>
          <CardItem>
            <label>出発地</label>
            <input
              type="text"
              name="origin"
              value={form.origin}
              onChange={handleChange}
              placeholder="例：鹿児島市"
            />
          </CardItem>

          <CardItem>
            <label>到着地</label>
            <input
              type="text"
              name="destination"
              value={form.destination}
              onChange={handleChange}
              placeholder="例：霧島市"
            />
          </CardItem>

          <CardItem>
            <label>立ち寄り地点（カンマ区切り）</label>
            <input
              type="text"
              name="waypoints"
              value={form.waypoints}
              onChange={handleChange}
              placeholder="例：国分, 加治木"
            />
          </CardItem>

          <CardItem>
            <button onClick={handleOptimize} style={{ padding: "8px 16px" }}>
              最適化する
            </button>
          </CardItem>
        </Card>
      </Container>

      {result && (
        <Container style={{ marginTop: 20 }}>
          <SectionTitle>最適化結果</SectionTitle>
          <Card>
            <CardItem>距離：{result.distance}</CardItem>
            <CardItem>所要時間：{result.time}</CardItem>
            <CardItem>
              最適化：{result.optimized ? "✔ 最適化済み" : "未最適化"}
            </CardItem>
            <CardItem>
              ルート：{result.routePoints.join(" → ")}
            </CardItem>
          </Card>

          <div
            style={{
              height: 300,
              background: "#eee",
              borderRadius: 8,
              marginTop: 12,
            }}
          ></div>
        </Container>
      )}
    </div>
  );
}
