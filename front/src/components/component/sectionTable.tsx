import { SectionRow } from "./sectionRow";
import { Th } from "../../Styles/table";

export type Section = {
  type?: string;
  node_id?: string;
  name?: string;
  coord?: { lat: number; lon: number };
  move?: string; // ← string が正しい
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


type SectionTableProps = {
  sections: Section[];
};

export const SectionTable = ({ sections }: SectionTableProps) => {
  return (
    <table
      style={{
        borderCollapse: "collapse",
        width: "100%",
        marginTop: "20px",
      }}
    >
      <thead>
        <tr>
          <Th>区間</Th>
          <Th>種別</Th>
          <Th>路線名</Th>
          <Th>出発</Th>
          <Th>到着</Th>
          <Th>所要時間</Th>
          <Th>距離</Th>
          <Th>運賃</Th>
          <Th>特急料金</Th>
          <Th>指定席料金</Th>
          <Th>特別車両料金</Th>
          <Th>地図</Th>
        </tr>
      </thead>

      <tbody>
        {sections.map((sec: Section, idx: number) => (
          <SectionRow key={idx} sec={sec} idx={idx} sections={sections} />
        ))}
      </tbody>
    </table>
  );
};
