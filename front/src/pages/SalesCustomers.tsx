import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type SalesCustomer = {
  id: number;
  name: string;
  contact: string;
  phone: string;
  email: string;
  memo: string;
};

export default function SalesCustomers() {
  const [customers, setCustomers] = useState<SalesCustomer[]>([]);

  useEffect(() => {
    const mock: SalesCustomer[] = [
      {
        id: 1,
        name: "株式会社さつま物流",
        contact: "山田太郎",
        phone: "099-123-4567",
        email: "yamada@satsuma.co.jp",
        memo: "冷凍便の相談あり",
      },
      {
        id: 2,
        name: "霧島フードサービス",
        contact: "佐藤花子",
        phone: "0995-22-1111",
        email: "sato@kirishima-food.jp",
        memo: "月間20件の配送依頼",
      }
    ];

    setCustomers(mock);
  }, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>顧客管理</SectionTitle>

      {customers.map((c) => (
        <Card key={c.id} style={{ marginBottom: 12 }}>
          <CardItem>会社名：{c.name}</CardItem>
          <CardItem>担当者：{c.contact}</CardItem>
          <CardItem>電話：{c.phone}</CardItem>
          <CardItem>Email：{c.email}</CardItem>
          <CardItem>メモ：{c.memo}</CardItem>

          <CardItem>
            <button
              onClick={() => (window.location.href = `/api/sales/customers/${c.id}`)}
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
