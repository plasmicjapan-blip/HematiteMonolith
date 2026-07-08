import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

export default function ServiceSalesMonthly() {
  type MonthlySales = {
  month: string;
  room: number;
  food: number;
  options: number;
};

  const [monthly, setMonthly] = useState<MonthlySales[]>([]);

  useEffect(() => {
    setMonthly([
      { month: "1月", room: 980000, food: 320000, options: 180000 },
      { month: "2月", room: 1020000, food: 340000, options: 150000 },
      { month: "3月", room: 1280000, food: 410000, options: 210000 },
      { month: "4月", room: 1430000, food: 450000, options: 230000 },
    ]);
  }, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>月次売上詳細</SectionTitle>

      {monthly.map((m, idx) => (
        <Card key={idx} style={{ marginBottom: 12 }}>
          <CardItem>{m.month}</CardItem>
          <CardItem>宿泊：¥{m.room.toLocaleString()}</CardItem>
          <CardItem>食事：¥{m.food.toLocaleString()}</CardItem>
          <CardItem>オプション：¥{m.options.toLocaleString()}</CardItem>
        </Card>
      ))}
    </Container>
  );
}
