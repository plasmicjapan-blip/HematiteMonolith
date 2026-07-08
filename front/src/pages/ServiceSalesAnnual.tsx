import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

export default function ServiceSalesAnnual() {
  type AnnualSales = {
  year: number;
  total: number;
  lastYear: number;
  busySeason: string[];
  slowSeason: string[];
  trend: {
    month: string;
    value: number;
  }[];
};

  const [annual, setAnnual] = useState<AnnualSales | null>(null);
  useEffect(() => {
    setAnnual({
      year: 2026,
      total: 15400000,
      lastYear: 14200000,
      busySeason: ["3月", "4月", "8月"],
      slowSeason: ["1月", "6月"],
      trend: [
        { month: "1月", value: 980000 },
        { month: "2月", value: 1120000 },
        { month: "3月", value: 1280000 },
        { month: "4月", value: 1430000 },
        { month: "5月", value: 1200000 },
        { month: "6月", value: 900000 },
      ]
    });
  }, []);

  if (!annual) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>年次売上詳細</SectionTitle>

      {/* 年次売上 */}
      <Card>
        <SectionTitle>年間売上</SectionTitle>
        <CardItem>今年：¥{annual.total.toLocaleString()}</CardItem>
        <CardItem>昨年：¥{annual.lastYear.toLocaleString()}</CardItem>
        <CardItem>前年比：{(((annual.total - annual.lastYear) / annual.lastYear) * 100).toFixed(1)}%</CardItem>
      </Card>

      {/* 繁忙期 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>繁忙期</SectionTitle>
        {annual.busySeason.map((b, idx) => (
          <CardItem key={idx}>{b}</CardItem>
        ))}
      </Card>

      {/* 閑散期 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>閑散期</SectionTitle>
        {annual.slowSeason.map((s, idx) => (
          <CardItem key={idx}>{s}</CardItem>
        ))}
      </Card>

      {/* 月別推移 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>月別売上推移</SectionTitle>
        {annual.trend.map((t, idx) => (
          <CardItem key={idx}>{t.month}：¥{t.value.toLocaleString()}</CardItem>
        ))}
      </Card>
    </Container>
  );
}
