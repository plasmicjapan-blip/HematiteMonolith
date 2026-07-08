import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type LoadingItem = {
  id: number;
  vehicle: string;
  capacityWeight: number;
  capacityVolume: number;
  currentWeight: number;
  currentVolume: number;
  cargoCount: number;
};

export default function Loading() {
  const [loadingList, setLoadingList] = useState<LoadingItem[]>([]);

  useEffect(() => {
    const mock: LoadingItem[] = [
      {
        id: 1,
        vehicle: "トラック12号",
        capacityWeight: 2000,
        capacityVolume: 12,
        currentWeight: 1820,
        currentVolume: 10.5,
        cargoCount: 14,
      },
      {
        id: 2,
        vehicle: "トラック5号",
        capacityWeight: 1500,
        capacityVolume: 10,
        currentWeight: 900,
        currentVolume: 6.2,
        cargoCount: 8,
      },
      {
        id: 3,
        vehicle: "軽バン3号",
        capacityWeight: 350,
        capacityVolume: 3,
        currentWeight: 210,
        currentVolume: 1.8,
        cargoCount: 3,
      },
    ];

    setLoadingList(mock);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>積載状況</SectionTitle>

        {loadingList.map((l) => {
          const weightRate = Math.round((l.currentWeight / l.capacityWeight) * 100);
          const volumeRate = Math.round((l.currentVolume / l.capacityVolume) * 100);

          return (
            <Card key={l.id} style={{ marginBottom: 12 }}>
              <CardItem>車両：{l.vehicle}</CardItem>
              <CardItem>荷物数：{l.cargoCount} 件</CardItem>

              <CardItem>
                重量：{l.currentWeight}kg / {l.capacityWeight}kg （積載率：{weightRate}%）
              </CardItem>

              <CardItem>
                容積：{l.currentVolume}㎥ / {l.capacityVolume}㎥ （積載率：{volumeRate}%）
              </CardItem>

              <CardItem>
                {weightRate >= 90 || volumeRate >= 90
                  ? "⚠ ほぼ満載です"
                  : "✔ 安全な積載量です"}
              </CardItem>
            </Card>
          );
        })}
      </Container>
    </div>
  );
}
