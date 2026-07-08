import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

type Driver = {
  id: number;
  name: string;
  status: string;
};

type Vehicle = {
  id: number;
  name: string;
  status: string;
};

type AssignState = {
  driverId: string;
  vehicleId: string;
};

export default function DriversAssign() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [assign, setAssign] = useState<AssignState>({
    driverId: "",
    vehicleId: ""
  });

  useEffect(() => {
    const mockDrivers: Driver[] = [
      { id: 1, name: "山田太郎", status: "稼働中" },
      { id: 2, name: "佐藤花子", status: "待機中" },
      { id: 3, name: "田中一郎", status: "休憩中" }
    ];

    const mockVehicles: Vehicle[] = [
      { id: 12, name: "トラック12号", status: "稼働中" },
      { id: 5, name: "トラック5号", status: "待機中" },
      { id: 3, name: "軽バン3号", status: "稼働中" }
    ];

    setDrivers(mockDrivers);
    setVehicles(mockVehicles);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    setAssign({ ...assign, [e.target.name]: e.target.value });
  };

  const handleAssign = () => {
    if (!assign.driverId || !assign.vehicleId) {
      alert("ドライバーと車両を選択してください");
      return;
    }

    alert(`ドライバーID ${assign.driverId} を 車両ID ${assign.vehicleId} に割り当てました`);
  };

  return (
    <div style={{ padding: 16 }}>
      <Container>
        <SectionTitle>ドライバー割り当て</SectionTitle>

        <Card>
          <CardItem>
            <label>ドライバー選択</label>
            <select
              name="driverId"
              value={assign.driverId}
              onChange={handleChange}
            >
              <option value="">選択してください</option>
              {drivers.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}（{d.status}）
                </option>
              ))}
            </select>
          </CardItem>

          <CardItem>
            <label>車両選択</label>
            <select
              name="vehicleId"
              value={assign.vehicleId}
              onChange={handleChange}
            >
              <option value="">選択してください</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}（{v.status}）
                </option>
              ))}
            </select>
          </CardItem>

          <CardItem>
            <button onClick={handleAssign} style={{ padding: "8px 16px" }}>
              割り当てる
            </button>
          </CardItem>
        </Card>
      </Container>

      <Container style={{ marginTop: 20 }}>
        <SectionTitle>現在の割り当て状況（例）</SectionTitle>
        <Card>
          <CardItem>山田太郎 → トラック12号</CardItem>
          <CardItem>佐藤花子 → トラック5号</CardItem>
          <CardItem>田中一郎 → 軽バン3号</CardItem>
        </Card>
      </Container>
    </div>
  );
}
