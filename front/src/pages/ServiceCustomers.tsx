import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

export default function ServiceCustomers() {
  type Customer = {
  id: number;
  name: string;
  phone: string;
  email: string;
  memo: string;
  repeat: number;
  lastVisit: string;
  notes: string;
};

  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
  const mock: Customer[] = [
    {
      id: 1,
      name: "山田太郎",
      phone: "090-1234-5678",
      email: "yamada@example.com",
      memo: "アレルギー：エビ",
      repeat: 4,
      lastVisit: "2026-06-20",
      notes: "静かな部屋を希望",
    },
    {
      id: 2,
      name: "佐藤花子",
      phone: "080-2222-3333",
      email: "sato@example.com",
      memo: "ペット同伴",
      repeat: 2,
      lastVisit: "2026-05-12",
      notes: "朝食は洋食希望",
    }
  ];

  setCustomers(mock);
}, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>宿泊者カルテ</SectionTitle>

      {customers.map((c) => (
        <Card key={c.id} style={{ marginBottom: 12 }}>
          <CardItem>名前：{c.name}</CardItem>
          <CardItem>電話：{c.phone}</CardItem>
          <CardItem>Email：{c.email}</CardItem>
          <CardItem>メモ：{c.memo}</CardItem>
          <CardItem>リピート回数：{c.repeat} 回</CardItem>
          <CardItem>最終来訪日：{c.lastVisit}</CardItem>
          <CardItem>注意事項：{c.notes}</CardItem>

          <CardItem>
            <button
              onClick={() => (window.location.href = `/service/customers/${c.id}`)}
              style={{ padding: "6px 12px" }}
            >
              詳細を見る
            </button>
          </CardItem>
        </Card>
      ))}

      <Card style={{ marginTop: 20 }}>
        <button
          onClick={() => (window.location.href = "/service/customers/new")}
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
          ＋ 新規顧客登録
        </button>
      </Card>
    </Container>
  );
}
