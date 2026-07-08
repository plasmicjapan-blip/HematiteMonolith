import { useState, useEffect } from "react";
import TrainTransitFormComponent from "./map/component/trainTransitFormComponent";
import V2MapAssetBlue from "./map/component/V2MapAssetBlue";

export type Section = {
  type?: string;
  name?: string;
  coord?: { lat: number; lon: number };
  node_types?: string[];
};

export type TransitProps = {
  index: number;
  startLat: number;
  startLon: number;
  goalLat: number;
  goalLon: number;
  centerLat: number;
  centerLon: number;
  date: string;
  data: Section[];
};

export default function MovingMapNavitime({
  index,
  date,
  data,
}: TransitProps) {

  const [startTime, setStartTime] = useState(date);

  const [startAddress, setStartAddress] = useState<Section | null>(null);
  const [goalAddress, setGoalAddress] = useState<Section | null>(null);

  const [coords, setCoords] = useState<[number, number][]>([]);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);

  const getPointCoord = (data: Section[], pointName: string) => {
    const point = data.find(
      (item) => item.type === "point" && item.name === pointName
    );
    return point?.coord ?? null;
  };

  useEffect(() => {
    const startCoord = getPointCoord(data, "start");
    const goalCoord = getPointCoord(data, "goal");

    if (startCoord) setStartAddress({ coord: startCoord });
    if (goalCoord) setGoalAddress({ coord: goalCoord });
  }, [data]);

  const handleSearch = async (startTime: string) => {
    if (!startAddress?.coord || !goalAddress?.coord) return;

    const start = `${startAddress.coord.lat},${startAddress.coord.lon}`;
    const goal = `${goalAddress.coord.lat},${goalAddress.coord.lon}`;

    const url = `http://localhost:5050/api/navitime/routeDirections?start=${start}&goal=${goal}&startTime=${startTime}&howToGet=route_transit`;

    const res = await fetch(url);
    const json = await res.json();
console.log(json)
    // data は props なので setData は存在しない
    // ここは「新しいルートを選択する」だけにする
    setSelectedRouteIndex(0);
  };

  useEffect(() => {
    const route = data[selectedRouteIndex];
    if (!route?.coord) return;

    // shape が無いので coords は空のまま
    setCoords([]);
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

      {coords.length > 0 && startAddress?.coord && (
        <V2MapAssetBlue
          key={index}
          start={[startAddress.coord.lat, startAddress.coord.lon]}
          coords={coords}
        />
      )}
    </>
  );
}
