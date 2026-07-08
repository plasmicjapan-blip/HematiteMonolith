import { useEffect, useState } from "react";

type TrainRouteSection = {
  link_name: string;
  node: {
    from: string;
    to: string;
  };
  fare: number;
};

type TrainRouteData = {
  start: { name: string };
  goal: { name: string };
  time: number;
  distance: number;
  fare: number;
  link_list: string[];
  total_commuter_pass?: {
    train?: {
      "1_month"?: number;
      "3_months"?: number;
      "6_months"?: number;
    };
  };
  transport_sections?: TrainRouteSection[];
};

export default function Search() {
  const [data, setData] = useState<TrainRouteData | null>(null);

  const openWidget = async () => {
    const host = window.location.host;
    const res = await fetch(
      `http://localhost:5050/api/trainwegets/trainwegets?host=${host}`
    );
    const json = await res.json();
    window.open(json.url, "_blank", "width=1024,height=713,top=100,left=100");
  };

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (!event.origin.includes("navitime.biz")) return;
      console.log("受け取ったデータ:", event.data);
      setData(event.data as TrainRouteData);
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  return (
    <>
      <button onClick={openWidget} style={{ marginLeft: "10px" }}>
        電車のほう
      </button>

      {data && (
        <div
          style={{
            padding: "16px",
            margin: "16px 0",
            borderRadius: "8px",
            background: "#f7f7f7",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <h3>電車ルート結果</h3>

          <p>🚩 出発: {data.start.name}</p>
          <p>🏁 到着: {data.goal.name}</p>
          <p>🕒 所要時間: {data.time} 分</p>
          <p>📏 距離: {(data.distance / 1000).toFixed(1)} km</p>
          <p>🚉 路線: {data.link_list.join("＝＞ ")}</p>
          <p>💴 運賃: {data.fare} 円</p>

          <h4>🎫 定期代</h4>
          <ul>
            <li>1ヶ月: {data.total_commuter_pass?.train?.["1_month"] ?? ""} 円</li>
            <li>3ヶ月: {data.total_commuter_pass?.train?.["3_months"] ?? ""} 円</li>
            <li>6ヶ月: {data.total_commuter_pass?.train?.["6_months"] ?? ""} 円</li>
          </ul>

          <table style={{ border: "1px solid #333" }}>
            <tr>
              <th>利用車両</th>
              <th>出発地</th>
              <th>行先</th>
              <th>運賃</th>
              <th>距離</th>
              <th>時間</th>
              <th>特急・指定席</th>
              <th>特別車両</th>
              <th>詳細</th>
            </tr>

            {data.transport_sections?.map((section: TrainRouteSection, index: number) => (
              <tr key={index}>
                <td>{section.link_name}</td>
                <td>{section.node.from}</td>
                <td>{section.node.to}</td>
                <td>{section.fare}円</td>
                <td>100Km</td>
                <td>1時間10分</td>
                <td>20,000円</td>
                <td>10,000円</td>
                <td>
                  <a href="https://api-sdk.navitime.co.jp/api/specs/api_guide/route_transit.html">
                    詳細
                  </a>
                </td>
              </tr>
            ))}
          </table>

          {data.transport_sections?.map((section: TrainRouteSection, index: number) => (
            <div key={index}>
              <p>{section.link_name}</p>
              <p>{section.node.from}</p>
              <p>{section.node.to}</p>
              <p>運賃：{section.fare}円</p>
              <hr />
            </div>
          ))}
        </div>
      )}

      <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify(data, null, 2)}</pre>
    </>
  );
}
