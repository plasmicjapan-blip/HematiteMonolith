import { useEffect, useState } from "react";
import {
  WorkerInfoContainer,
  WorkerCard,
  WorkerTitle,
  WorkerStatus
} from "../Styles/layout";

export default function UserInfo() {
  type WorkerInfo = {
  name: string;
  role: string;
  status: string;
  vehicle: string;
  route: string;
  origin: string;
  destination: string;
  gps: any;
  startTime: string;
  drivingHours: number;
  cargoWeight: number;
  cargoVolume: number;
  capacityWeight: number;
  capacityVolume: number;
  notes: string;
};

  const [info, setInfo] = useState<WorkerInfo | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    const load = async () => {
      const res = await fetch("http://localhost:5000/api/driver/status", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      setInfo({
        name: data.name ?? "不明",
        role: "ドライバー",
        status: data.status ?? "driving", // driving / rest / waiting / done
        vehicle: data.vehicle ?? "未割り当て",
        route: data.route ?? "未設定",
        origin: data.origin ?? "",
        destination: data.destination ?? "",
        gps: data.gps ?? null,
        startTime: data.startTime ?? "",
        drivingHours: data.drivingHours ?? 0,
        cargoWeight: data.cargoWeight ?? 0,
        cargoVolume: data.cargoVolume ?? 0,
        capacityWeight: data.capacityWeight ?? 0,
        capacityVolume: data.capacityVolume ?? 0,
        notes: data.notes ?? "",
      });
    };

    load();
  }, []);

  if (!info) return <div>Loading...</div>;

  const weightRate = Math.round((info.cargoWeight / info.capacityWeight) * 100);
  const volumeRate = Math.round((info.cargoVolume / info.capacityVolume) * 100);

  return (
    <WorkerInfoContainer>
      <h1>マイページ（ドライバー）</h1>

      {/* 基本情報 */}
      <WorkerCard>
        <WorkerTitle>基本情報</WorkerTitle>
        <p>名前：{info.name}</p>
        <p>役割：{info.role}</p>
        <p>
          ステータス：
          <WorkerStatus status={info.status}>
            {info.status === "driving"
              ? "運転中"
              : info.status === "rest"
              ? "休憩中"
              : info.status === "waiting"
              ? "待機中"
              : "完了"}
          </WorkerStatus>
        </p>
        <p>運転時間：{info.drivingHours} 時間</p>
      </WorkerCard>

      {/* 車両情報 */}
      <WorkerCard>
        <WorkerTitle>担当車両</WorkerTitle>
        <p>車両：{info.vehicle}</p>
        <p>積載重量：{info.cargoWeight} / {info.capacityWeight} kg（{weightRate}%）</p>
        <p>積載容積：{info.cargoVolume} / {info.capacityVolume} ㎥（{volumeRate}%）</p>
      </WorkerCard>

      {/* 今日のルート */}
      <WorkerCard>
        <WorkerTitle>今日のルート</WorkerTitle>
        <p>出発地：{info.origin}</p>
        <p>目的地：{info.destination}</p>

        {info.origin && info.destination && (
          <iframe
            width="100%"
            height="250"
            style={{ borderRadius: 12, marginTop: 12 }}
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              info.origin + " to " + info.destination
            )}&output=embed`}
          />
        )}
      </WorkerCard>

      {/* 注意事項 */}
      <WorkerCard>
        <WorkerTitle>注意事項</WorkerTitle>
        <p>{info.notes || "特になし"}</p>
      </WorkerCard>
    </WorkerInfoContainer>
  );
}
