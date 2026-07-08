import { useState, useEffect } from "react";
import MapPage from "../components/MapPage";
import {
  Container,
  Label,
  Input,
  Button,
  ListContainer,
  Title,
  Text,
  SaveButton,
  ItemCard,
  SavedMessage,
} from "../Styles/address";
import api from "../lib/api";
import { useOutletContext } from "react-router-dom";

type AddressProps = {
  onSelect: (item: any, items: any) => void;
};

export default function Address({ onSelect }: AddressProps) {
  const { name } = useOutletContext<{ name: string }>();

  // ★ 未使用警告を避けるために _ にする
  const [_data, _setData] = useState("");
  const [_startTime, _setStartTime] = useState("");

  const [items, setItems] = useState<any>(null);
  const [address, setAddress] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const [saved, setSaved] = useState(false);

  // ★ routeData は string ではなく object 扱いにする
  const [routeData, setRouteData] = useState<any>(null);

  // ★ Navitime の逆ジオコーディング結果も object 扱いにする
  const [reserveStart, setReserveStart] = useState<any>(null);
  const [reserveGoal, setReserveGoal] = useState<any>(null);

  useEffect(() => {
    async function loadRoute() {
      const stored = JSON.parse(localStorage.getItem("me") || "{}");
      const me = stored._id;
      const res = await api.post("/auth/selectedRoute", { me });
      setRouteData(res.data);
    }
    loadRoute();
  }, []);

  const load = async () => {
    const res = await fetch(
      `http://localhost:5000/api/address/address?word=${address}`
    );
    const json = await res.json();
    setItems(json);
  };

  const saveToDB = async () => {
    if (!selected) return;
    const res = await fetch("http://localhost:5000/api/address/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    await res.json();
    setSaved(true);
  };

  // ★ start セクション取得
  function getStartSection(routeData: any) {
    const sections = routeData?.selectedReturnRoute?.sections;
    if (!sections) return null;
    return sections.find((sec: any) => sec.name === "start") || null;
  }

  // ★ goal セクション取得
  function getGoalSection(routeData: any) {
    const sections = routeData?.selectedReturnRoute?.sections;
    if (!sections) return null;
    return sections.find((sec: any) => sec.name === "goal") || null;
  }

  const routeDistance: number | undefined =
    routeData?.selectedReturnRoute?.summary?.move?.distance / 1000;

  const start = getStartSection(routeData);
  const startLat: number | undefined = start?.coord?.lat;
  const startLon: number | undefined = start?.coord?.lon;

  const goal = getGoalSection(routeData);
  const goalLat: number | undefined = goal?.coord?.lat;
  const goalLon: number | undefined = goal?.coord?.lon;

  // ★ 逆ジオコーディング
  useEffect(() => {
    if (!startLat || !startLon || !goalLat || !goalLon) return;

    const handleSearch = async (
      startLat: number,
      startLon: number,
      goalLat: number,
      goalLon: number
    ) => {
      const startUrl = `http://localhost:5050/api/navitime/geocoding?coord=${startLat},${startLon}`;
      const goalUrl = `http://localhost:5050/api/navitime/geocoding?coord=${goalLat},${goalLon}`;

      const startRes = await fetch(startUrl);
      const goalRes = await fetch(goalUrl);

      const reserveStartGeoCording = await startRes.json();
      const reserveGoalGeoCording = await goalRes.json();

      setReserveStart(reserveStartGeoCording);
      setReserveGoal(reserveGoalGeoCording);
    };

    handleSearch(startLat, startLon, goalLat, goalLon);
  }, [startLat, startLon, goalLat, goalLon]);

  return (
    <Container>
      <div>{name}さんの異動前の住所から勤務地迄</div>

      <div>
        異動前の住所から勤務公署までの行きの距離:
        {routeDistance && routeDistance + "km"}
      </div>

      <div>
        異動前の住所:
        {reserveStart && reserveStart?.items?.[0]?.name}
      </div>

      <div>
        通勤場所:
        {reserveGoal && reserveGoal?.items?.[0]?.name}
      </div>

      {startLat !== undefined && startLon !== undefined && (
        <MapPage lat={startLat} lon={startLon} />
      )}

      {goalLat !== undefined && goalLon !== undefined && (
        <MapPage lat={goalLat} lon={goalLon} />
      )}

      <Label>住所または居所：</Label>
      <Input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        type="text"
      />
      <Button onClick={load}>アドレス</Button>

      {items && (
        <ListContainer>
          {items.items?.map((item: any) => (
            <ItemCard
              key={item.code}
              selected={selected?.code === item.code}
              onClick={() => {
                setSelected(item);
                onSelect(item, items);
              }}
            >
              <Title>{item.name}</Title>
              <MapPage lat={item.coord.lat} lon={item.coord.lon} />
              {item.postal_code && (
                <Text>郵便番号: {item.postal_code}</Text>
              )}
              <Text>緯度: {item.coord.lat}</Text>
              <Text>経度: {item.coord.lon}</Text>
            </ItemCard>
          ))}

          {selected && (
            <SaveButton onClick={saveToDB}>
              この住所をDBに保存する
            </SaveButton>
          )}

          {saved && <SavedMessage>保存されました</SavedMessage>}
        </ListContainer>
      )}
    </Container>
  );
}
