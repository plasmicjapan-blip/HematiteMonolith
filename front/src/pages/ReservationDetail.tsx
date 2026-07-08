import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type ReservationOption = {
  name: string;
  price: number;
};

type ReservationDetailData = {
  id: string | undefined;
  customer: {
    name: string;
    phone: string;
    email: string;
    memo: string;
  };
  room: {
    name: string;
    capacity: number;
    type: string;
  };
  date: string;
  nights: number;
  price: number;
  options: ReservationOption[];
  checkin: string;
  checkout: string;
};

export default function ReservationDetail() {
  const { id } = useParams();
  const [reservation, setReservation] = useState<ReservationDetailData | null>(null);

  useEffect(() => {
    const mock: ReservationDetailData = {
      id,
      customer: {
        name: "山田太郎",
        phone: "090-1234-5678",
        email: "yamada@example.com",
        memo: "アレルギー：エビ",
      },
      room: {
        name: "和室A",
        capacity: 4,
        type: "和室",
      },
      date: "2026-07-10",
      nights: 2,
      price: 28000,
      options: [
        { name: "朝食付き", price: 1500 },
        { name: "夕食付き", price: 3000 },
      ],
      checkin: "15:00",
      checkout: "10:00",
    };

    setReservation(mock);
  }, [id]);

  if (!reservation) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>予約詳細</SectionTitle>

      <Card>
        <SectionTitle>顧客情報</SectionTitle>
        <CardItem>名前：{reservation.customer.name}</CardItem>
        <CardItem>電話：{reservation.customer.phone}</CardItem>
        <CardItem>Email：{reservation.customer.email}</CardItem>
        <CardItem>メモ：{reservation.customer.memo}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>部屋情報</SectionTitle>
        <CardItem>部屋名：{reservation.room.name}</CardItem>
        <CardItem>タイプ：{reservation.room.type}</CardItem>
        <CardItem>定員：{reservation.room.capacity} 名</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>料金</SectionTitle>
        <CardItem>基本料金：¥{reservation.price.toLocaleString()}</CardItem>

        <SectionTitle>オプション</SectionTitle>
        {reservation.options.map((o: ReservationOption, idx: number) => (
          <CardItem key={idx}>
            {o.name}：¥{o.price.toLocaleString()}
          </CardItem>
        ))}
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>チェックイン／チェックアウト</SectionTitle>
        <CardItem>チェックイン：{reservation.checkin}</CardItem>
        <CardItem>チェックアウト：{reservation.checkout}</CardItem>
      </Card>
    </Container>
  );
}
