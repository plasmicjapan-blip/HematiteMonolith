import V2MapAsset from "./component/V2MapAsset";
import { useState, useEffect } from "react";
import { Container, SectionTitle, List, Item } from "../../Styles/table";
import NavitimeComponent from "./component/NavitimeComponent";

// ★ Navitime の住所型
type Address = {
  coord: {
    lat: number;
    lon: number;
  };
  text?: string;
};

// ★ Navitime のルート型
type NavitimeRoute = {
  shapes: {
    features: {
      geometry: {
        coordinates: [number, number][];
      };
    }[];
  };
};

type NavitimeResponse = {
  items: NavitimeRoute[];
};

export default function RouteMap() {
  // ★ start / goal は Address 型にする
  const [start, setStart] = useState<Address | null>(null);
  const [goal, setGoal] = useState<Address | null>(null);

  // ★ data は NavitimeResponse | null
  const [data, setData] = useState<NavitimeResponse | null>(null);

  // ★ coordsList は [number, number][][]（複数ルート）
  const [coordsList, setCoordsList] = useState<[number, number][][]>([]);

  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);

  // ① NAVITIME API を叩く
  useEffect(() => {
    if (!start?.coord || !goal?.coord) return;

    const fetchRoute = async () => {
      const res = await fetch(
        `http://localhost:5050/api/navitime/routeDirections?start=${start.coord.lat},${start.coord.lon}&goal=${goal.coord.lat},${goal.coord.lon}&howToGet=route_car`
      );

      const json = await res.json();
      setData(json);
      setSelectedRouteIndex(0);
    };

    fetchRoute();
  }, [start, goal]);

  // ② data → coordsList を作成
  useEffect(() => {
    if (!data?.items) return;

    const allCoords = data.items.map((route) => {
      const features = route.shapes?.features;
      if (!features) return [];

      const coords: [number, number][] = [];

      for (const feature of features) {
        for (const [lon, lat] of feature.geometry.coordinates) {
          coords.push([lat, lon]);
        }
      }

      return coords;
    });

    setCoordsList(allCoords);
  }, [data]);

  const currentCoords = coordsList[selectedRouteIndex] || [];

  return (
    <Container>
      <SectionTitle>一般的に利用しうる最短経路（朱線）で記す</SectionTitle>
      <Item>※一般的に熊本では🚗移動</Item>

      <List>
        <Item>
          <NavitimeComponent
            start={{ value: start, set: setStart }}
            goal={{ value: goal, set: setGoal }}
          />
        </Item>

        {coordsList.length > 1 && (
          <Item>
            <label>ルート選択：</label>
            <select
              value={selectedRouteIndex}
              onChange={(e) => setSelectedRouteIndex(Number(e.target.value))}
            >
              {coordsList.map((_, i) => (
                <option key={i} value={i}>
                  ルート {i + 1}
                </option>
              ))}
            </select>
          </Item>
        )}

        {currentCoords.length > 0 && (
          <Item>
            <V2MapAsset
              key={selectedRouteIndex}
              start={currentCoords[0]}
              coords={currentCoords}
            />
          </Item>
        )}

        <Item>
          <a href="http://localhost:5173">戻る</a>
        </Item>
      </List>
    </Container>
  );
}
