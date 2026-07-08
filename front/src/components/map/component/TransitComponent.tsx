import { useState } from "react";
import TransitFormComponent from "./transitFormComponent";

type TransitProps = {
  startAddress: any;
  goalAddress: any;
};

export default function TransitComponent({ startAddress, goalAddress }: TransitProps) {
  const date = new Date();
  const today = date.toLocaleDateString("ja-JP");

  const [startTime, setStartTime] = useState(today);

  // ★ これが必要
  const [data, setData] = useState<any>(null);

  const handleSearch = async (startTime: any) => {
    const start = `${startAddress.coord.lat},${startAddress.coord.lon}`;
    const goal = `${goalAddress.coord.lat},${goalAddress.coord.lon}`;

    const url = `http://localhost:5050/api/navitime/transit?start=${start}&goal=${goal}&start_time=${startTime}`;
    const res = await fetch(url);
    const json = await res.json();

    setData(json); // ← これで TS が黙る
  };


  return (
    <>
      <TransitFormComponent
        startTime={startTime}
        setStartTime={setStartTime}
        startAddress={startAddress}
        goalAddress={goalAddress}
        onSearch={handleSearch}
      />

      {/* デバッグ表示（任意） */}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </>
  );
}
