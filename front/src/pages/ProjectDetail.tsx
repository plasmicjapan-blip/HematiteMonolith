import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type DispatchItem = {
  id: number;
  vehicle: string;
  driver: string;
  date: string;
};

type Project = {
  id: string | undefined;
  title: string;
  customer: string;
  amount: number;
  status: string;
  deadline: string;
  quoteId: number;
  dispatch: DispatchItem[];
};

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const mock: Project = {
      id,
      title: "定期配送契約（霧島フード）",
      customer: "霧島フードサービス",
      amount: 320000,
      status: "見積中",
      deadline: "2026-07-10",
      quoteId: 1,
      dispatch: [
        {
          id: 12,
          vehicle: "トラック12号",
          driver: "山田太郎",
          date: "2026-07-05",
        },
        {
          id: 5,
          vehicle: "トラック5号",
          driver: "佐藤花子",
          date: "2026-07-04",
        },
      ],
    };

    setProject(mock);
  }, [id]);

  if (!project) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>案件詳細：{project.title}</SectionTitle>

      <Card>
        <CardItem>顧客：{project.customer}</CardItem>
        <CardItem>金額：¥{project.amount.toLocaleString()}</CardItem>
        <CardItem>ステータス：{project.status}</CardItem>
        <CardItem>納期：{project.deadline}</CardItem>

        <CardItem>
          見積：
          <button
            onClick={() =>
              (window.location.href = `/api/sales/quotes/${project.quoteId}`)
            }
            style={{ padding: "6px 12px", marginLeft: 8 }}
          >
            見積を見る
          </button>
        </CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>配車状況</SectionTitle>

        {project.dispatch.map((d: DispatchItem) => (
          <CardItem key={d.id}>
            {d.date}：{d.vehicle}（{d.driver}）
          </CardItem>
        ))}
      </Card>
    </Container>
  );
}
