import { useState } from "react";

type NavitimeRouteItem = {
  summary: any;
  sections: any[];
};

type NavitimeTransitResponse = {
  items: NavitimeRouteItem[];
};

export default function Transit() {
  const [start, setStart] = useState("");
  const [goal, setGoal] = useState("");
  const [startTime, setStartTime] = useState("");
  const [data, setData] = useState<NavitimeTransitResponse | null>(null);

  async function load() {
    try {
      const url = `http://localhost:5050/api/navitime/transit?start=${start}&goal=${goal}&start_time=${startTime}`;
      const res = await fetch(url);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("API error:", err);
    }
  }

  return (
    <>
      {/* ▼ 入力フォーム */}
      <div style={{ marginBottom: "20px" }}>
        <div>
          <label>出発駅ID: </label>
          <input value={start} onChange={(e) => setStart(e.target.value)} />
        </div>

        <div>
          <label>到着駅ID: </label>
          <input value={goal} onChange={(e) => setGoal(e.target.value)} />
        </div>

        <div>
          <label>出発時刻: </label>
          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value + ":00")}
          />
        </div>

        <button onClick={load}>検索する</button>
      </div>

      {/* ▼ 結果表示 */}
      {!data && <div>検索してください</div>}

           <pre style={{ whiteSpace: "pre-wrap" }}>
        {JSON.stringify(data, null, 2)}
      </pre> 
    </>
  );
}
