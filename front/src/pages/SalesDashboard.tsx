import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type SalesKPI = {
  monthly: number;
  annual: number;
  occupancy: number;
  avgPrice: number;
};

type SalesTrend = {
  month: string;
  value: number;
};

type SalesBreakdown = {
  room: number;
  food: number;
  options: number;
};

type SalesDashboardData = {
  kpi: SalesKPI;
  trend: SalesTrend[];
  breakdown: SalesBreakdown;
};

export default function ServiceSalesDashboard() {
  const [data, setData] = useState<SalesDashboardData | null>(null);

  useEffect(() => {
    const mock: SalesDashboardData = {
      kpi: {
        monthly: 1280000,
        annual: 15400000,
        occupancy: 82,
        avgPrice: 14500,
      },
      trend: [
        { month: "1月", value: 980000 },
        { month: "2月", value: 1120000 },
        { month: "3月", value: 1280000 },
        { month: "4月", value: 1430000 },
      ],
      breakdown: {
        room: 980000,
        food: 320000,
        options: 180000,
      },
    };

    setData(mock);
  }, []);

  if (!data) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>売上ダッシュボード</SectionTitle>

      {/* KPI */}
      <Card>
        <SectionTitle>KPI（主要指標）</SectionTitle>
        <CardItem>月次売上：¥{data.kpi.monthly.toLocaleString()}</CardItem>
        <CardItem>年次売上：¥{data.kpi.annual.toLocaleString()}</CardItem>
        <CardItem>稼働率：{data.kpi.occupancy}%</CardItem>
        <CardItem>平均客単価：¥{data.kpi.avgPrice.toLocaleString()}</CardItem>
      </Card>

      {/* 売上推移 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>売上推移（折れ線グラフ予定）</SectionTitle>
        {data.trend.map((t, idx) => (
          <CardItem key={idx}>
            {t.month}：¥{t.value.toLocaleString()}
          </CardItem>
        ))}
      </Card>

      {/* 売上内訳 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>売上内訳</SectionTitle>
        <CardItem>宿泊：¥{data.breakdown.room.toLocaleString()}</CardItem>
        <CardItem>食事：¥{data.breakdown.food.toLocaleString()}</CardItem>
        <CardItem>オプション：¥{data.breakdown.options.toLocaleString()}</CardItem>
      </Card>
    </Container>
  );
}
