import { useState, useEffect } from "react";
import TrainTransitFormComponent from "./trainTransitFormComponent";
import V2MapAssetBlue from "./V2MapAssetBlue";

type TransitProps = {
  startAddress: any;
  goalAddress: any;
  startTime: any;
  setStartTime: any;
};


type NavitimeRoute = {
  shapes: {
    features: {
      geometry: {
        coordinates: [number, number][];
      };
    }[];
  };
  sections: any[];
};

type NavitimeResponse = {
  items: NavitimeRoute[];
};


export default function TransitComponent({
  startAddress,
  goalAddress,
  startTime,
  setStartTime,
}: TransitProps) {

  // ★ data の型を NavitimeResponse | null にする
  const [data, setData] = useState<NavitimeResponse | null>(null);

  // ★ coords の型を number[][] にする
  const [coords, setCoords] = useState<[number, number][]>([]);


  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);
  const [firstStation, setFirstStation] = useState<any>(null);

  const handleSearch = async (startTime: any) => {
    const start = `${startAddress.coord.lat},${startAddress.coord.lon}`;
    const goal = `${goalAddress.coord.lat},${goalAddress.coord.lon}`;

    const url = `http://localhost:5050/api/navitime/routeDirections?start=${start}&goal=${goal}&startTime=${startTime}&howToGet=route_transit`;

    const res = await fetch(url);
    const json = await res.json();

    setData(json);
    setSelectedRouteIndex(0);
  };

  // ★ ルート shape 描画
  useEffect(() => {
    if (!data?.items?.[selectedRouteIndex]?.shapes?.features) return;

    const features = data.items[selectedRouteIndex].shapes.features;
    const newCoords: [number, number][] = [];
    for (const feature of features) {
      for (const [lon, lat] of feature.geometry.coordinates) {
        newCoords.push([lat, lon]);
      }
    }

    setCoords(newCoords);
  }, [data, selectedRouteIndex]);

  // ★ firstStation の抽出
  useEffect(() => {
    const route = data?.items?.[selectedRouteIndex];
    if (!route?.shapes?.features) return;

   const newCoords: [number, number][] = [];
    for (const feature of route.shapes.features) {
      for (const [lon, lat] of feature.geometry.coordinates) {
        newCoords.push([lat, lon]);
      }
    }

    setCoords(newCoords);

    const station = route.sections.find((s: any) =>
      s.node_types?.includes("station")
    );

    setFirstStation(station);
  }, [data, selectedRouteIndex]);

  return (
    <>
      <TrainTransitFormComponent
        startTime={startTime}
        setStartTime={setStartTime}
        startAddress={startAddress}
        goalAddress={goalAddress}
        onSearch={handleSearch}
      />

      {/* ルート選択 */}
      {data && data?.items?.length > 1 && (
        <div style={{ margin: "10px 0" }}>
          <label>ルート選択：</label>
          <select
            value={selectedRouteIndex}
            onChange={(e) => setSelectedRouteIndex(Number(e.target.value))}
          >
            {data.items.map((_, i) => (
              <option key={i} value={i}>
                ルート {i + 1}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* 地図描画 */}
      {coords.length > 0 && firstStation && (
        <V2MapAssetBlue
          key={selectedRouteIndex}
          start={[firstStation.coord.lat, firstStation.coord.lon]}
          coords={coords}
        />
      )}
    </>
  );
}
