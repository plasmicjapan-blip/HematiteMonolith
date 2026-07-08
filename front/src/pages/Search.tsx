import { useEffect,useState } from "react";
export default function Search() {
  type NavitimeRoute = {
  start: { name: string };
  goal: { name: string };
  time: number;
  distance: number;
  fare?: { unit_1024_1?: number };
  taxi?: number;
};

        const [data,setData] = useState<NavitimeRoute | null>(null);
  const openWidget = async () => {
    const host = window.location.host;

    const res = await fetch(
      `http://localhost:5050/api/signature/widget-url?host=${host}`
    );
    const json = await res.json();

    window.open(json.url, "_blank", "width=1024,height=713,top=100,left=100");
  };
 useEffect(() => {
  const handler = (event: MessageEvent) => {
    if (!event.origin.includes("navitime.biz")) return;
    console.log("受け取ったデータ:", event.data);
    setData(event.data as NavitimeRoute);
  };

  window.addEventListener("message", handler);
  return () => window.removeEventListener("message", handler);
}, []);

  return (
    <>
    <input type="date"/>


      <button onClick={openWidget} style={{ marginLeft: "10px" }}>
        車の料金計算ウィジェットを開く
      </button>
      <div
        style={{
          padding: "16px",
          margin: "16px 0",
          borderRadius: "8px",
          background: "#f7f7f7",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <h3>車ルート結果</h3>
        <p>🚩 出発: {data?.start.name}</p>
        <p>🏁 到着: {data?.goal.name}</p>
        <p>🕒 所要時間: {data?.time} 分</p>
        <p>📏 距離: {data ? (data.distance / 1000).toFixed(1) : "-"} km</p>
        <p>💴 高速料金（目安）: {data?.fare?.unit_1024_1} 円〜</p>
        <p>🚕 タクシー料金目安: {data?.taxi} 円</p>
      </div>
                 <pre style={{ whiteSpace: "pre-wrap" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </>
  );
}