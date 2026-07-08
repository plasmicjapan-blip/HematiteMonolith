import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

export default function ServiceReservations() {
  type Reservation = {
  id: number;
  customer: string;
  room: string;
  date: string;
  nights: number;
  status: string;
};
const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    // 本来は API から取得
    setReservations([
      {
        id: 1,
        customer: "山田太郎",
        room: "和室A",
        date: "2026-07-10",
        nights: 2,
        status: "確定",
      },
      {
        id: 2,
        customer: "佐藤花子",
        room: "洋室B",
        date: "2026-07-12",
        nights: 1,
        status: "仮予約",
      },
      {
        id: 3,
        customer: "霧島フード（団体）",
        room: "大広間",
        date: "2026-07-15",
        nights: 1,
        status: "確定",
      }
    ]);
  }, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>予約管理</SectionTitle>

      {reservations.map((r) => (
        <Card key={r.id} style={{ marginBottom: 12 }}>
          <CardItem>顧客：{r.customer}</CardItem>
          <CardItem>部屋：{r.room}</CardItem>
          <CardItem>日付：{r.date}</CardItem>
          <CardItem>泊数：{r.nights} 泊</CardItem>
          <CardItem>ステータス：{r.status}</CardItem>

          <CardItem>
            <button
              onClick={() => (window.location.href = `/service/reservations/${r.id}`)}
              style={{ padding: "6px 12px" }}
            >
              詳細を見る
            </button>
          </CardItem>
        </Card>
      ))}

      <Card style={{ marginTop: 20 }}>
        <button
          onClick={() => (window.location.href = "/service/reservations/new")}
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
          ＋ 新規予約
        </button>
      </Card>
    </Container>
  );
}
