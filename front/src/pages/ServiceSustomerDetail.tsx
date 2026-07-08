import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ServiceCustomerDetail() {
  type CustomerDetail = {
  id: string | undefined;
  name: string;
  phone: string;
  email: string;
  memo: string;
  repeat: number;
  lastVisit: string;
  notes: string;
  history: {
    date: string;
    room: string;
    nights: number;
  }[];
};

  const { id } = useParams();
  const [customer, setCustomer] =useState<CustomerDetail | null>(null);

  useEffect(() => {
    // 本来は API から取得
    setCustomer({
      id,
      name: "山田太郎",
      phone: "090-1234-5678",
      email: "yamada@example.com",
      memo: "アレルギー：エビ",
      repeat: 4,
      lastVisit: "2026-06-20",
      notes: "静かな部屋を希望",
      history: [
        { date: "2026-06-20", room: "和室A", nights: 2 },
        { date: "2026-04-10", room: "洋室B", nights: 1 },
        { date: "2026-01-15", room: "和室A", nights: 2 }
      ]
    });
  }, [id]);

  if (!customer) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>宿泊者カルテ（顧客詳細）</SectionTitle>

      {/* 基本情報 */}
      <Card>
        <SectionTitle>基本情報</SectionTitle>
        <CardItem>名前：{customer.name}</CardItem>
        <CardItem>電話：{customer.phone}</CardItem>
        <CardItem>Email：{customer.email}</CardItem>
      </Card>

      {/* 顧客メモ */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>顧客メモ</SectionTitle>
        <CardItem>{customer.memo}</CardItem>
      </Card>

      {/* 注意事項 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>注意事項</SectionTitle>
        <CardItem>{customer.notes}</CardItem>
      </Card>

      {/* リピート履歴 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>リピート履歴</SectionTitle>
        <CardItem>来訪回数：{customer.repeat} 回</CardItem>
        <CardItem>最終来訪日：{customer.lastVisit}</CardItem>
      </Card>

      {/* 過去の予約履歴 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>過去の予約履歴</SectionTitle>
        {customer.history.map((h, idx) => (
          <CardItem key={idx}>
            {h.date}：{h.room}（{h.nights} 泊）
          </CardItem>
        ))}
      </Card>

      {/* 予約作成ボタン */}
      <Card style={{ marginTop: 20 }}>
        <button
          onClick={() => (window.location.href = `/service/reservations/new?customer=${customer.id}`)}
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
          ＋ この顧客で予約を作成
        </button>
      </Card>
    </Container>
  );
}
