import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type CargoItem = {
  weight: number;
  volume: number;
};

export default function LoadingCalc() {
  const [vehicle] = useState({
    name: "トラック12号",
    capacityWeight: 2000, // kg
    capacityVolume: 12,   // 立米
  });

  const [cargoList, setCargoList] = useState<CargoItem[]>([]);
  const [cargo, setCargo] = useState({ weight: "", volume: "" });

  const navigate = useNavigate();

  const addCargo = () => {
    if (!cargo.weight || !cargo.volume) return;

    const newItem: CargoItem = {
      weight: Number(cargo.weight),
      volume: Number(cargo.volume),
    };

    setCargoList([...cargoList, newItem]);
    setCargo({ weight: "", volume: "" });
  };

  const totalWeight = cargoList.reduce((sum, c) => sum + c.weight, 0);
  const totalVolume = cargoList.reduce((sum, c) => sum + c.volume, 0);

  const weightRate = Math.round((totalWeight / vehicle.capacityWeight) * 100);
  const volumeRate = Math.round((totalVolume / vehicle.capacityVolume) * 100);

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>積載計算</SectionTitle>

        <Card>
          <CardItem>車両：{vehicle.name}</CardItem>
          <CardItem>最大重量：{vehicle.capacityWeight} kg</CardItem>
          <CardItem>最大容積：{vehicle.capacityVolume} ㎥</CardItem>
        </Card>

        <Card style={{ marginTop: 16 }}>
          <CardItem>
            <label>荷物重量 (kg)</label>
            <input
              type="number"
              value={cargo.weight}
              onChange={(e) => setCargo({ ...cargo, weight: e.target.value })}
              placeholder="例：120"
            />
          </CardItem>

          <CardItem>
            <label>荷物容積 (㎥)</label>
            <input
              type="number"
              value={cargo.volume}
              onChange={(e) => setCargo({ ...cargo, volume: e.target.value })}
              placeholder="例：0.8"
            />
          </CardItem>

          <CardItem>
            <button onClick={addCargo} style={{ padding: "8px 16px" }}>
              荷物を追加
            </button>
          </CardItem>
        </Card>

        <Container style={{ marginTop: 20 }}>
          <SectionTitle>計算結果</SectionTitle>

          <Card>
            <CardItem>荷物数：{cargoList.length} 件</CardItem>
            <CardItem>総重量：{totalWeight} kg</CardItem>
            <CardItem>総容積：{totalVolume} ㎥</CardItem>

            <CardItem>
              重量積載率：{weightRate}%{" "}
              {weightRate >= 100
                ? "⚠ 超過"
                : weightRate >= 90
                ? "⚠ ほぼ満載"
                : "✔ OK"}
            </CardItem>

            <CardItem>
              容積積載率：{volumeRate}%{" "}
              {volumeRate >= 100
                ? "⚠ 超過"
                : volumeRate >= 90
                ? "⚠ ほぼ満載"
                : "✔ OK"}
            </CardItem>

            <CardItem>
              <button
                onClick={() =>
                  navigate(
                    `/dispatch/new?weight=${totalWeight}&volume=${totalVolume}`
                  )
                }
                style={{ padding: "8px 16px" }}
              >
                配車登録へ反映する
              </button>
            </CardItem>
          </Card>
        </Container>
      </Container>
    </div>
  );
}
