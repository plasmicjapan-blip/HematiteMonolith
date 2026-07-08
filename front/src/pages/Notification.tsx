import { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  padding: 20px;
`;

const Card = styled.div`
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 16px;
`;

const Title = styled.h2`
  margin-bottom: 12px;
`;

const NotificationItem = styled.div`
  padding: 12px;
  border-bottom: 1px solid #eee;
`;

const Badge = styled.span<{ unread: boolean }>`
  background: ${(props) => (props.unread ? "#00a0a0" : "#ccc")};
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  margin-left: 8px;
`;


export default function Notifications() {
  const [notifications] = useState([
    {
      id: 1,
      title: "配車指示",
      message: "本日の担当は トラック12号 → 鹿児島 → 霧島ルートです。",
      unread: true,
      time: "10:15",
    },
    {
      id: 2,
      title: "ルート変更",
      message: "国分IC付近で渋滞発生。Google Maps 推奨ルートに切り替えてください。",
      unread: true,
      time: "09:50",
    },
    {
      id: 3,
      title: "積載注意",
      message: "積載率が 92% に達しています。走行時は急ブレーキに注意してください。",
      unread: false,
      time: "昨日",
    },
    {
      id: 4,
      title: "勤怠アラート",
      message: "連続運転時間が 4 時間を超えました。休憩を推奨します。",
      unread: true,
      time: "08:40",
    },
    {
      id: 5,
      title: "車両メンテナンス",
      message: "トラック12号のオイル交換が必要です。帰庫後に整備担当へ連絡してください。",
      unread: false,
      time: "昨日",
    },
  ]);

  return (
    <Container>
      <h1>ドライバー通知</h1>

      <Card>
        <Title>最新の通知</Title>

        {notifications.map((n) => (
          <NotificationItem key={n.id}>
            <strong>
              {n.title}
              <Badge unread={n.unread}>
                {n.unread ? "未読" : "既読"}
              </Badge>
            </strong>
            <p>{n.message}</p>
            <small>{n.time}</small>
          </NotificationItem>
        ))}
      </Card>
    </Container>
  );
}
