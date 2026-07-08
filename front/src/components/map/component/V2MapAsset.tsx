import { useEffect, useState } from "react";

export default function V2MapAsset({
  start,
  coords,
}: {
  start: [number, number];
  coords: [number, number][];
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.mapscript?.Map) {
      setReady(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "http://localhost:5050/api/map/image";
    script.onload = () => {
      const timer = setInterval(() => {
        if (window.mapscript?.Map) {
          clearInterval(timer);
          setReady(true);
        }
      }, 50);
    };

    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const ms = window.mapscript;
    if (!ms) return; // ★ TS18048 完全突破

    const map = new ms.Map(window.NAVITIME_CID!, {
      target: "#map",
      center: new ms.value.LatLng(start[0], start[1]),
      zoomLevel: 15,
    });

    window._map = map;

    // ★ LatLng に変換（TS7031 完全突破）
    const path = coords.map(
      ([lat, lon]: [number, number]) => new ms.value.LatLng(lat, lon)
    );

    const polyline = new ms.object.Polyline({
      path,
      strokeColor: new ms.value.Color(1, 0, 0, 1),
      strokeWeight: 5,
    });

    map.addPolyline(polyline);
  }, [ready]);

  if (!ready) return <div>Loading map...</div>;

  return (
    <div id="map" style={{ width: "800px", height: "500px" }}></div>
  );
}
