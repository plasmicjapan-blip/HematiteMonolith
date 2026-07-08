import {SectionTable} from "./sectionTable"
import {useState} from "react"
import { makeMapUrl } from "./utils/makeMapUrl";
import { toKm } from "./utils/toKm";
import SelectStartRouteButton from "./handleSelectStartRoute"
import SelectReturnRouteButton from "./handleSelectReturnRoute";
import MovingMapNavitime from "../MovingMapNavitime";

type RouteItemProps = {
  index: number;
  item: any; // Navitime route
  startTime: string;
  startAddress: any;
  goalAddress: any;
};

export const RouteItem = ({
  index,
  item,
  startTime,
  startAddress,
  goalAddress,
}: RouteItemProps) => {

  const [open, setOpen] = useState(false);

  const s = item.summary;
  const sections = item.sections;

  const startLat = s.start.coord.lat;
  const startLon = s.start.coord.lon;

  const goalLat = s.goal.coord.lat;
  const goalLon = s.goal.coord.lon;

  const centerLat = (startLat + goalLat) / 2;
  const centerLon = (startLon + goalLon) / 2;

  const startMapUrl = makeMapUrl(startLat, startLon, 15, 150, 150);
  const goalMapUrl = makeMapUrl(goalLat, goalLon, 15, 150, 150);
  const centerMapUrl = makeMapUrl(centerLat, centerLon, 8, 300, 150);

  return (
    <div style={{ marginBottom: "40px" }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          cursor: "pointer",
          background: "#f5f5f5",
          padding: "10px",
          borderRadius: "4px"
        }}
      >
        <strong>経路 {index + 1}</strong>
        <div>所要時間: {s.move.time} 分</div>
        <div>距離: {(s.move.distance / 1000).toFixed(1)} km</div>
        <div>運賃: {s.move?.fare?.unit_0} 円</div>
        <div style={{ fontSize: "12px", color: "#666" }}>
          {open ? "▲ 詳細を閉じる" : "▼ 詳細を見る"}
        </div>
      </div>

      {open && (
        <div>
          <SelectStartRouteButton
            index={index}
            startTime={startTime}
            startAddress={startAddress}
            goalAddress={goalAddress}
            item={item}
          />

          <SelectReturnRouteButton
            index={index}
            startTime={startTime}
            startAddress={startAddress}
            goalAddress={goalAddress}
            item={item}
          />

          <h3>経路 {index + 1}</h3>

          <p>出発: {startAddress.name}</p>
          <p>到着: {goalAddress.name}</p>
          <p>所要時間（合計）: {s.move.time} 分</p>
          <p>距離（合計）: {toKm(s.move.distance)} km</p>
          <p>運賃（合計）: {s.move?.fare?.unit_0} 円</p>

          <MovingMapNavitime
            index={index}
            startLat={startLat}
            startLon={startLon}
            goalLat={goalLat}
            goalLon={goalLon}
            centerLat={centerLat}
            centerLon={centerLon}
            date={startTime}
            data={sections}
          />

          <h3>全体の地図</h3>
          <img src={centerMapUrl} width={300} height={150} />

          <h3>出発地の地図（{s.start.name}）</h3>
          <img src={startMapUrl} width={150} height={150} />

          <h3>到着地の地図（{s.goal.name}）</h3>
          <img src={goalMapUrl} width={150} height={150} />

          <SectionTable sections={sections} />
        </div>
      )}
    </div>
  );
};
