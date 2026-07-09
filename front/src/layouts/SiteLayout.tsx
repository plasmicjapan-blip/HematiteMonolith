import { Outlet } from "react-router-dom";
import  { useEffect, useState } from "react";
import { useAuthStore } from "../store/auth";
import { LayoutWrapper, Content, MainArea } from "../Styles/layout";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import BottomBar from "./components/BottomBar"; 
import NotificationToast from "../components/component/NotificationToast";

export default function SiteLayout() {
  const { user, login } = useAuthStore();
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("me");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      login(JSON.parse(storedUser), storedToken);
    }
  }, []);

  useEffect(() => {
    const base = import.meta.env.VITE_API_ORIGIN;
    const wsUrl = base.replace("http", "ws") + "/api/notify/ws";

    const ws = new WebSocket(wsUrl);

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setToast(data.text);
    };

    return () => ws.close();
  }, []);

  return (
    <LayoutWrapper>

      {toast && (
        <NotificationToast
          message={toast}
          onClose={() => setToast(null)}
        />
      )}

      <TopBar user={user}/> 

      <MainArea>
        <Sidebar/>
        <Content>
          <Outlet context={{ name: user || null }} />
        </Content>
      </MainArea>

      <BottomBar /> 
    </LayoutWrapper>
  );
}
