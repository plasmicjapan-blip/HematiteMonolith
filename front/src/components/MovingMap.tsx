import { useEffect, useRef} from "react";
import L from "leaflet";

import { navitimeToLeafletLine } from "../components/component/utils/navitimeToLeafletLine";

export default function MovingMap({
  centerLat,
  centerLon,
  date,
  data,
}: any) {
  const mapRef = useRef<L.Map | null>(null);

  function extractPoints(sections: any) {
    return sections
      .filter((sec: any) => sec.type === "point" && sec.coord)
      .map((sec: any) => ({
        lat: sec.coord.lat,
        lon: sec.coord.lon,
      }));
  }

  async function fetchAllRoutes(points: any, startTime: any) {
    const results = [];

    for (let i = 0; i < points.length - 1; i++) {
      const start = `${points[i].lat},${points[i].lon}`;
      const goal = `${points[i + 1].lat},${points[i + 1].lon}`;

      const url = `http://localhost:5050/api/navitime/route?start=${start}&goal=${goal}&start_time=${startTime}`;

      const res = await fetch(url);
      const json = await res.json();

      results.push(json);
    }

    return results;
  }
  function drawNavitimeRoute(map: L.Map, line: [number, number][]) {
    L.polyline(line, {
      color: "red",
      weight: 5,
    }).addTo(map);
  }

  async function drawAll(map: any, data: any, startTime: any) {
  const sections = data;
  const points = extractPoints(sections);

  const routes = await fetchAllRoutes(points, startTime);

  // 全部の line を入れる配列
  const mergedLine: [number, number][] = [];

  for (let i = 0; i < routes.length; i++) {
    const routeJson = routes[i];
    if (!routeJson) continue;

    const from = points[i];
    const to = points[i + 1];

    let line: [number, number][];

    if (!routeJson.features || routeJson.features.length === 0) {
      line = [
        [from.lat, from.lon],
        [to.lat, to.lon],
      ];
    } else {
      line = navitimeToLeafletLine(routeJson);
    }

    // マージ
    mergedLine.push(...line);
  }

  // 最後に 1 回だけ描画
  drawNavitimeRoute(map, mergedLine);
}

useEffect(() => {
  if (!mapRef.current) {
    const map = L.map("map").setView([centerLat, centerLon], 16);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);
  }
}, []); // ← 初回だけ

useEffect(() => {
  if (mapRef.current && data) {
    drawAll(mapRef.current, data, date);
  }
}, [data]);

  return <div id="map" style={{ height: "500px", width: "800px" }} />;
}