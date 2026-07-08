import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type Quote = {
  id: number;
  project: string;
  customer: string;
  total: number;
  created: string;
};

export default function SalesQuotes() {
  const [quotes, setQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    const mock: Quote[] = [
      {
        id: 1,
        project: "定期配送契約（霧島フード）",
        customer: "霧島フードサービス",
        total: 320000,
        created: "2026-07-05",
      },
      {
        id: 2,
        project: "スポット配送（鹿児島 → 熊本）",
        customer: "さつま物流",
        total: 58000,
        created: "2026-07-04",
      }
    ];

    setQuotes(mock);
  }, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>見積管理</SectionTitle>

      {quotes.map((q) => (
        <Card key={q.id} style={{ marginBottom: 12 }}>
          <CardItem>案件：{q.project}</CardItem>
          <CardItem>顧客：{q.customer}</CardItem>
          <CardItem>見積金額：¥{q.total.toLocaleString()}</CardItem>
          <CardItem>作成日：{q.created}</CardItem>

          <CardItem>
            <button
              onClick={() => (window.location.href = `/api/sales/quotes/${q.id}`)}
              style={{ padding: "6px 12px" }}
            >
              詳細を見る
            </button>
          </CardItem>
        </Card>
      ))}
    </Container>
  );
}
