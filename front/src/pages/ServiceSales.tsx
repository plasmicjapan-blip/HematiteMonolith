import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

export default function ServiceSales() {
  type DailySales = {
  date: string;
  room: number;
  food: number;
  options: number;
};

type SalesSummary = {
  daily: DailySales[];
  monthly: number;
  annual: number;
};

  const [sales, setSales] =  useState<SalesSummary>({
    daily: [],
    monthly: 0,
    annual: 0
  });

useEffect(() => {
  const mock: SalesSummary = {
    daily: [
      { date: "2026-07-06", room: 28000, food: 4500, options: 1500 },
      { date: "2026-07-05", room: 32000, food: 6000, options: 3000 },
    ],
    monthly: 1280000,
    annual: 15400000
  };

  setSales(mock);
}, []);


  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>売上管理</SectionTitle>

      {/* 日次売上 */}
      <Card>
        <SectionTitle>日次売上</SectionTitle>
        {sales.daily.map((d, idx) => (
          <CardItem key={idx}>
            {d.date}：宿泊 ¥{d.room.toLocaleString()} / 食事 ¥{d.food.toLocaleString()} / オプション ¥{d.options.toLocaleString()}
          </CardItem>
        ))}
      </Card>

      {/* 月次売上 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>月次売上</SectionTitle>
        <CardItem>¥{sales.monthly.toLocaleString()}</CardItem>
      </Card>

      {/* 年次売上 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>年次売上</SectionTitle>
        <CardItem>¥{sales.annual.toLocaleString()}</CardItem>
      </Card>

      {/* 詳細分析ページへの導線 */}
      <Card style={{ marginTop: 20 }}>
        <button
          onClick={() => (window.location.href = "/service/sales/dashboard")}
          style={{
            padding: "12px",
            width: "100%",
            fontSize: "16px",
            fontWeight: 600,
            background: "#0077cc",
            color: "white",
            borderRadius: "8px"
          }}
        >
          売上ダッシュボードを見る
        </button>
      </Card>
    </Container>
  );
}
