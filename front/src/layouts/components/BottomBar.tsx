import { BottomBarLayout, BottomButtonGroup, BottomLink, badgeStyle } from "../../Styles/layout";
import { useState, useEffect } from "react";
import MiniChatBox from "../../components/component/MiniChatBox";

export default function BottomBar() {
  const [openChat, setOpenChat] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [messages, setMessages] = useState<any[]>([]);


  useEffect(() => {
    const base = import.meta.env.VITE_API_ORIGIN;
    const wsUrl = base.replace("http", "ws") + "/api/chat/ws";

    const ws = new WebSocket(wsUrl);

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (!openChat) {
        setUnreadCount((prev) => prev + 1);
      }

      setMessages((prev) => [...prev, msg]);
    };

    return () => ws.close();
  }, [openChat]);

  useEffect(() => {
    if (openChat) setUnreadCount(0);
  }, [openChat]);

  return (
    <BottomBarLayout style={{ position: "relative" }}>
      <BottomButtonGroup>

        {/* 営業専用メニュー */}
        <BottomLink to="/sales/dashboard">ダッシュボード</BottomLink>
        <BottomLink to="/sales/customers">顧客管理</BottomLink>
        <BottomLink to="/sales/projects">案件管理</BottomLink>
        <BottomLink to="/sales/quotes">見積管理</BottomLink>
        <BottomLink to="/sales/notes">営業メモ</BottomLink>

        {/* チャット */}
        <div
          style={{
            marginLeft: "auto",
            padding: "8px 12px",
            cursor: "pointer",
            fontWeight: 600,
            position: "relative"
          }}
          onClick={() => setOpenChat(!openChat)}
        >
          🗨️ Chat
          {unreadCount > 0 && (
            <span style={badgeStyle}>{unreadCount}</span>
          )}
        </div>

      </BottomButtonGroup>

      {openChat && (
        <MiniChatBox onClose={() => setOpenChat(false)} messages={messages} />
      )}
    </BottomBarLayout>
  );
}

