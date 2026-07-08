import { toKm } from "./utils/toKm";
import { Td } from "../../Styles/table";
import { makeMapUrl } from "./utils/makeMapUrl";

type Section = {
  type?: string;
  node_id?: string;
  name?: string;
  coord?: { lat: number; lon: number };
  move?: string;
  line_name?: string;
  time?: number;
  distance?: number;
  transport?: {
    links?: {
      from: { id: string; name: string };
      to: { id: string; name: string };
    }[];
    fare?: {
      unit_0?: number;
      unit_1?: number;
      unit_2?: number;
      unit_3?: number;
    };
  };
};

export const SectionRow = ({
  sec,
  idx,
  sections,
}: {
  sec: Section;
  idx: number;
  sections: Section[];
}) => {
  if (sec.type === "point") {
    return (
      <tr>
        <Td>{idx}</Td>
        <Td>乗換</Td>
        <Td>―</Td>
        <Td>{sec.name}</Td>
        <Td>―</Td>
        <Td>―</Td>
        <Td>―</Td>
        <Td>―</Td>
        <Td>―</Td>
        <Td>―</Td>
        <Td>―</Td>
        <Td>（地図なし）</Td>
      </tr>
    );
  }

  const link = sec.transport?.links?.[0];
  if (!link) {
    return (
      <tr>
        <Td>{idx}</Td>
        <Td>{sec.move}</Td>
        <Td>{sec.line_name}</Td>
        <Td>―</Td>
        <Td>―</Td>
        <Td>{sec.time} 分</Td>
        <Td>{sec.distance !== undefined ? `${toKm(sec.distance)} km` : "―"}</Td>
        <Td>{sec.transport?.fare?.unit_0 ?? "―"} 円</Td>
        <Td>{sec.transport?.fare?.unit_1 ?? "―"} 円</Td>
        <Td>{sec.transport?.fare?.unit_2 ?? "―"} 円</Td>
        <Td>{sec.transport?.fare?.unit_3 ?? "―"} 円</Td>
        <Td>（地図なし）</Td>
      </tr>
    );
  }

  const fromPoint = sections.find(
    (s: Section) => s.type === "point" && s.node_id === link.from.id
  );

  const toPoint = sections.find(
    (s: Section) => s.type === "point" && s.node_id === link.to.id
  );

  if (!fromPoint?.coord || !toPoint?.coord) {
    return (
      <tr>
        <Td>{idx}</Td>
        <Td>{sec.move}</Td>
        <Td>{sec.line_name}</Td>
        <Td>{link.from.name}</Td>
        <Td>{link.to.name}</Td>
        <Td>{sec.time} 分</Td>
        <Td>{sec.distance !== undefined ? `${toKm(sec.distance)} km` : "―"}</Td>
        <Td>{sec.transport?.fare?.unit_0 ?? "―"} 円</Td>
        <Td>{sec.transport?.fare?.unit_1 ?? "―"} 円</Td>
        <Td>{sec.transport?.fare?.unit_2 ?? "―"} 円</Td>
        <Td>{sec.transport?.fare?.unit_3 ?? "―"} 円</Td>
        <Td>（地図なし）</Td>
      </tr>
    );
  }

  const centerLat = (fromPoint.coord.lat + toPoint.coord.lat) / 2;
  const centerLon = (fromPoint.coord.lon + toPoint.coord.lon) / 2;
  const mapUrl = makeMapUrl(centerLat, centerLon, 14, 150, 150);

  return (
    <tr>
      <Td>{idx}</Td>
      <Td>{sec.move}</Td>
      <Td>{sec.line_name}</Td>
      <Td>{link.from.name}</Td>
      <Td>{link.to.name}</Td>
      <Td>{sec.time} 分</Td>
      <Td>{sec.distance !== undefined ? `${toKm(sec.distance)} km` : "―"}</Td>
      <Td>{sec.transport?.fare?.unit_0 ?? "―"} 円</Td>
      <Td>{sec.transport?.fare?.unit_1 ?? "―"} 円</Td>
      <Td>{sec.transport?.fare?.unit_2 ?? "―"} 円</Td>
      <Td>{sec.transport?.fare?.unit_3 ?? "―"} 円</Td>
      <Td>
        <img src={mapUrl} width={150} height={150} />
      </Td>
    </tr>
  );
};
