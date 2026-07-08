import { TopBarLayout } from "../../Styles/layout";
import { useState, useEffect } from "react";
import LogoutButton from "../../components/component/LogoutButton";
import LoginButton from "../../components/component/LoginButton";

export default function TopBar({ name }: { name: string | null }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
<TopBarLayout>
  <div className="left">Clover オールインワン</div>

  <div className="right" style={{ display: "flex", gap: "20px", alignItems: "center" }}>
    <span>{time.toLocaleTimeString()}</span>

    {name ? (
      <>
        <span>ようこそ {name} さん</span>
        <LogoutButton />
      </>
    ) : (
      <LoginButton />
    )}
  </div>
</TopBarLayout>


  );
}
