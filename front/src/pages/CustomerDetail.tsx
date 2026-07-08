import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type Project = {
  id: number;
  title: string;
  amount: number;
  status: string;
};

type Quote = {
  id: number;
  title: string;
  total: number;
};

type Customer = {
  id: string | undefined;
  name: string;
  contact: string;
  phone: string;
  email: string;
  memo: string;
  salesTotal: number;
  projects: Project[];
  quotes: Quote[];
};

export default function CustomerDetail() {
  const { id } = useParams();
  const [customer, setCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    setCustomer({
      id,
      name: "霧島フードサービス",
      contact: "佐藤花子",
      phone: "0995-22-1111",
      email: "sato@kirishima-food.jp",
      memo: "冷凍便の相談あり。月間20件の配送依頼。",
      salesTotal: 1280000,
      projects: [
        { id: 1, title: "定期配送契約", amount: 320000, status: "見積中" },
        { id: 2, title: "スポット配送（鹿児島→熊本）", amount: 58000, status: "受注" }
      ],
      quotes: [
        { id: 1, title: "定期配送契約 見積", total: 320000 },
        { id: 2, title: "スポット配送 見積", total: 58000 }
      ]
    });
  }, [id]);

  if (!customer) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>顧客詳細：{customer.name}</SectionTitle>

      <Card>
        <CardItem>担当者：{customer.contact}</CardItem>
        <CardItem>電話：{customer.phone}</CardItem>
        <CardItem>Email：{customer.email}</CardItem>
        <CardItem>売上累計：¥{customer.salesTotal.toLocaleString()}</CardItem>
        <CardItem>メモ：{customer.memo}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>過去案件</SectionTitle>
        {customer.projects.map((p) => (
          <CardItem key={p.id}>
            {p.title}（¥{p.amount.toLocaleString()} / {p.status}）
          </CardItem>
        ))}
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>見積一覧</SectionTitle>
        {customer.quotes.map((q) => (
          <CardItem key={q.id}>
            {q.title}（¥{q.total.toLocaleString()}）
          </CardItem>
        ))}
      </Card>
    </Container>
  );
}
