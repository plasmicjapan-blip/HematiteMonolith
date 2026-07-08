import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type SalesNote = {
  id: string | undefined;
  title: string;
  content: string;
  date: string;
  customer: {
    id: number;
    name: string;
    contact: string;
    phone: string;
  };
  project: {
    id: number;
    title: string;
    status: string;
    amount: number;
  };
  nextAction: string;
  memo: string;
};

export default function SalesNoteDetail() {
  const { id } = useParams();
  const [note, setNote] = useState<SalesNote | null>(null);

  useEffect(() => {
    const mock: SalesNote = {
      id,
      title: "霧島フード：冷凍便の相談",
      content: "月間20件の冷凍配送の見積依頼。来週打ち合わせ予定。",
      date: "2026-07-05",
      customer: {
        id: 1,
        name: "霧島フードサービス",
        contact: "佐藤花子",
        phone: "0995-22-1111",
      },
      project: {
        id: 1,
        title: "定期配送契約",
        status: "見積中",
        amount: 320000,
      },
      nextAction: "来週の打ち合わせで配送頻度とルートを確定する",
      memo: "冷凍便の温度管理について質問される可能性あり",
    };

    setNote(mock);
  }, [id]);

  if (!note) return null;

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>営業メモ詳細</SectionTitle>

      <Card>
        <CardItem>タイトル：{note.title}</CardItem>
        <CardItem>内容：{note.content}</CardItem>
        <CardItem>日付：{note.date}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>顧客情報</SectionTitle>
        <CardItem>会社名：{note.customer.name}</CardItem>
        <CardItem>担当者：{note.customer.contact}</CardItem>
        <CardItem>電話：{note.customer.phone}</CardItem>

        <CardItem>
          <button
            onClick={() =>
              (window.location.href = `/sales/customers/${note.customer.id}`)
            }
            style={{ padding: "6px 12px" }}
          >
            顧客詳細を見る
          </button>
        </CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>関連案件</SectionTitle>
        <CardItem>案件名：{note.project.title}</CardItem>
        <CardItem>ステータス：{note.project.status}</CardItem>
        <CardItem>金額：¥{note.project.amount.toLocaleString()}</CardItem>

        <CardItem>
          <button
            onClick={() =>
              (window.location.href = `/sales/projects/${note.project.id}`)
            }
            style={{ padding: "6px 12px" }}
          >
            案件詳細を見る
          </button>
        </CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>次回アクション</SectionTitle>
        <CardItem>{note.nextAction}</CardItem>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle>補足メモ</SectionTitle>
        <CardItem>{note.memo}</CardItem>
      </Card>
    </Container>
  );
}
