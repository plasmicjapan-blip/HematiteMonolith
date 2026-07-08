import { useState } from "react";

export default function Transit() {
  const [start, setStart] = useState("");
  const [goal, setGoal] = useState("");
  const [startTime, setStartTime] = useState("");
  const [data, setData] = useState<any>(null);

  async function load() {
    try {
      const url = `http://localhost:5050/api/navitime/transit?start=${start}&goal=${goal}&start_time=${startTime}`;
      const res = await fetch(url);
      const json = await res.json();
      setData(json);
      console.log(json);
    } catch (err) {
      console.error("API error:", err);
    }
  }

  function toKm(meter: number) {
    return (meter / 1000).toFixed(1);
  }

  const th = {
    border: "1px solid #333",
    padding: "8px",
    background: "#eaeaea",
    fontWeight: "bold",
  };

  const td = {
    border: "1px solid #333",
    padding: "8px",
  };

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

      {data &&
        data.items?.map((item: any, i: number) => {
          const s = item.summary;
          const sections = item.sections;

          const startLat = s.start.coord.lat;
          const startLon = s.start.coord.lon;

          const goalLat = s.goal.coord.lat;
          const goalLon = s.goal.coord.lon;

          const pointCoords = sections
            .filter((s: any) => s.type === "point" && s.coord)
            .map((s: any) => `${s.coord.lat},${s.coord.lon}`);

          pointCoords.push(`${s.goal.coord.lat},${s.goal.coord.lon}`);

          const pathParam = `${pointCoords.join(";")};color=ff0000;width=40`;

          const centerLat = s.start.coord.lat;
          const centerLon = s.start.coord.lon;

          // ▼ 地図URL
          const routeMapUrl = `https://trial.api-service.navitime.biz/m2302330/v1/map_image
            ?center=${centerLat},${centerLon}
            &zoom=11
            &width=600
            &height=600
            &path=${encodeURIComponent(pathParam)}
            &host=localhost
            &request_code=RequestTest0001
            &signature=82a186fd5cc8ff7c8cee822ef9a05161c9422a054de11c5b93a34a2f6eb15dd5`
            .replace(/\s+/g, "");

          const startMapUrl =
            `https://trial.api-service.navitime.biz/m2302330/v1/map_image
              ?center=${startLat},${startLon}
              &zoom=15
              &width=300
              &height=300
              &host=localhost
              &request_code=RequestTest0001
              &signature=82a186fd5cc8ff7c8cee822ef9a05161c9422a054de11c5b93a34a2f6eb15dd5`.replace(
              /\s+/g, "",);

          const goalMapUrl =
            `https://trial.api-service.navitime.biz/m2302330/v1/map_image
              ?center=${goalLat},${goalLon}
              &zoom=15
              &width=300
              &height=300
              &host=localhost
              &request_code=RequestTest0001
              &signature=82a186fd5cc8ff7c8cee822ef9a05161c9422a054de11c5b93a34a2f6eb15dd5`.replace(
              /\s+/g,"",);

          return (
            <div key={i} style={{ marginBottom: "40px" }}>
              <h3>経路 {i + 1}</h3>

              {/* --- 全体概要 --- */}
              <p>出発: {s.start.name}</p>
              <p>到着: {s.goal.name}</p>
              <p>所要時間（合計）: {s.move.time} 分</p>
              <p>距離（合計）: {toKm(s.move.distance)} km</p>
              <p>運賃（合計）: {s.move.fare.unit_0} 円</p>

              <h3>出発地の地図（{s.start.name}）</h3>
              <img src={startMapUrl} width={300} height={300} />

              <h3>到着地の地図（{s.goal.name}）</h3>
              <img src={goalMapUrl} width={300} height={300} />

              <h3>ルート全体の地図（線付き）</h3>
              <img src={routeMapUrl} width={600} height={600} />
              <h4>区間詳細</h4>

              {/* --- sections をループ --- */}
              <table
                style={{
                  borderCollapse: "collapse",
                  width: "100%",
                  marginTop: "20px",
                }}
              >
                <thead>
                  <tr>
                    <th style={th}>区間</th>
                    <th style={th}>種別</th>
                    <th style={th}>路線名</th>
                    <th style={th}>出発</th>
                    <th style={th}>到着</th>
                    <th style={th}>所要時間</th>
                    <th style={th}>距離</th>
                    <th style={th}>運賃</th>
                    <th style={th}>特急料金</th>
                    <th style={th}>指定席料金</th>
                    <th style={th}>特別車両料金</th>
                    <th style={th}>地図</th>
                  </tr>
                </thead>

                <tbody>
                  {sections.map((sec: any, idx: number) => {
                    // ▼ 乗換地点（point）
                    if (sec.type === "point") {
                      return (
                        <tr key={idx}>
                          <td style={td}>{idx}</td>
                          <td style={td}>乗換</td>
                          <td style={td}>―</td>
                          <td style={td}>{sec.name}</td>
                          <td style={td}>―</td>
                          <td style={td}>―</td>
                          <td style={td}>―</td>
                          <td style={td}>―</td>
                          <td style={td}>―</td>
                          <td style={td}>―</td>
                          <td style={td}>―</td>
                          <td style={td}>（地図なし）</td>
                        </tr>
                      );
                    }

                    // ▼ move 区間
                    const link = sec.transport?.links?.[0];
                    if (!link) {
                      return (
                        <tr key={idx}>
                          <td style={td}>{idx}</td>
                          <td style={td}>{sec.move}</td>
                          <td style={td}>{sec.line_name}</td>
                          <td style={td}>―</td>
                          <td style={td}>―</td>
                          <td style={td}>{sec.time} 分</td>
                          <td style={td}>{toKm(sec.distance)} km</td>
                          <td style={td}>
                            {sec.transport?.fare?.unit_0 ?? "―"} 円
                          </td>
                          <td style={td}>
                            {sec.transport?.fare?.express ?? "―"} 円
                          </td>
                          <td style={td}>
                            {sec.transport?.fare?.green ?? "―"} 円
                          </td>
                          <td style={td}>
                            {sec.transport?.fare?.reserved ?? "―"} 円
                          </td>
                          <td style={td}>（地図なし）</td>
                        </tr>
                      );
                    }

                    // ▼ from/to の駅ID
                    const fromId = link.from.id;
                    const toId = link.to.id;

                    // ▼ sections の中から point を探す
                    const fromPoint = sections.find(
                      (s: any) => s.type === "point" && s.node_id === fromId,
                    );
                    const toPoint = sections.find(
                      (s: any) => s.type === "point" && s.node_id === toId,
                    );

                    // ▼ 緯度経度が無ければ地図なし
                    if (!fromPoint?.coord || !toPoint?.coord) {
                      return (
                        <tr key={idx}>
                          <td style={td}>{idx}</td>
                          <td style={td}>{sec.move}</td>
                          <td style={td}>{sec.line_name}</td>
                          <td style={td}>{link.from.name}</td>
                          <td style={td}>{link.to.name}</td>
                          <td style={td}>{sec.time} 分</td>
                          <td style={td}>{toKm(sec.distance)} km</td>
                          <td style={td}>
                            {sec.transport?.fare?.unit_0 ?? "―"} 円
                          </td>
                          <td style={td}>
                            {sec.transport?.fare?.express ?? "―"} 円
                          </td>
                          <td style={td}>
                            {sec.transport?.fare?.green ?? "―"} 円
                          </td>
                          <td style={td}>
                            {sec.transport?.fare?.reserved ?? "―"} 円
                          </td>
                          <td style={td}>（地図なし）</td>
                        </tr>
                      );
                    }

                    // ▼ 緯度経度（度）
                    const fromLat = fromPoint.coord.lat;
                    const fromLon = fromPoint.coord.lon;
                    const toLat = toPoint.coord.lat;
                    const toLon = toPoint.coord.lon;

                    const centerLat = (fromLat + toLat) / 2;
                    const centerLon = (fromLon + toLon) / 2;

                    const mapUrl =
                      `https://trial.api-service.navitime.biz/m2302330/v1/map_image
                        ?center=${centerLat},${centerLon}
                        &zoom=14
                        &width=200
                        &height=200
                        &host=localhost
                        &request_code=RequestTest0001
                        &signature=82a186fd5cc8ff7c8cee822ef9a05161c9422a054de11c5b93a34a2f6eb15dd5`.replace(
                        /\s+/g,"",);

                    return (
                      <tr key={idx}>
                        <td style={td}>{idx}</td>
                        <td style={td}>{sec.move}</td>
                        <td style={td}>{sec.line_name}</td>
                        <td style={td}>{link.from.name}</td>
                        <td style={td}>{link.to.name}</td>
                        <td style={td}>{sec.time} 分</td>
                        <td style={td}>{toKm(sec.distance)} km</td>
                        <td style={td}>
                          {sec.transport?.fare?.unit_0 ?? "―"} 円
                        </td>
                        <td style={td}>
                          {sec.transport?.fare?.express ?? "―"} 円
                        </td>
                        <td style={td}>
                          {sec.transport?.fare?.green ?? "―"} 円
                        </td>
                        <td style={td}>
                          {sec.transport?.fare?.reserved ?? "―"} 円
                        </td>
                        <td style={td}>
                          <img src={mapUrl} width={200} height={200} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        })}
      <pre style={{ whiteSpace: "pre-wrap" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </>
  );
}
