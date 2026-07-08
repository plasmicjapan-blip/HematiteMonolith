import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type QuoteItem = {
  name: string;
  price: number;
};

type Quote = {
  id: string | undefined;
  project: string;
  customer: string;
  total: number;
  cost: number;
  profit: number;
  items: QuoteItem[];
};

export default function QuoteDetail() {
  const { id } = useParams();
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    const mock: Quote = {
      id,
      project: "定期配送契約（霧島フード）",
      customer: "霧島フードサービス",
      total: 320000,
      cost: 210000,
      profit: 110000,
      items: [
        { name: "配送費（鹿児島→霧島）", price: 180000 },
        { name: "人件費", price: 30000 },
        { name: "燃料費", price: 10000 },
      ],
    };

    setQuote(mock);
  }, [id]);

  if (!quote) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>見積詳細：{quote.project}</SectionTitle>

      <Card>
        <CardItem>顧客：{quote.customer}</CardItem>
        <CardItem>見積金額：¥{quote.total.toLocaleString()}</CardItem>
        <CardItem>原価：¥{quote.cost.toLocaleString()}</CardItem>
        <CardItem>粗利：¥{quote.profit.toLocaleString()}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>内訳</SectionTitle>
        {quote.items.map((i: QuoteItem, idx: number) => (
          <CardItem key={idx}>
            {i.name}：¥{i.price.toLocaleString()}
          </CardItem>
        ))}
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>PDF</SectionTitle>
        <CardItem>※ PDF生成は後で追加できます</CardItem>
      </Card>
    </Container>
  );
}
