import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type Project = {
  id: number;
  title: string;
  customer: string;
  amount: number;
  status: string;
  deadline: string;
};

export default function SalesProjects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const mock: Project[] = [
      {
        id: 1,
        title: "定期配送契約（霧島フード）",
        customer: "霧島フードサービス",
        amount: 320000,
        status: "見積中",
        deadline: "2026-07-10",
      },
      {
        id: 2,
        title: "スポット配送（鹿児島 → 熊本）",
        customer: "さつま物流",
        amount: 58000,
        status: "受注",
        deadline: "2026-07-06",
      }
    ];

    setProjects(mock);
  }, []);

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>案件管理</SectionTitle>

      {projects.map((p) => (
        <Card key={p.id} style={{ marginBottom: 12 }}>
          <CardItem>案件名：{p.title}</CardItem>
          <CardItem>顧客：{p.customer}</CardItem>
          <CardItem>金額：¥{p.amount.toLocaleString()}</CardItem>
          <CardItem>ステータス：{p.status}</CardItem>
          <CardItem>納期：{p.deadline}</CardItem>

          <CardItem>
            <button
              onClick={() => (window.location.href = `/api/sales/projects/${p.id}`)}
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
