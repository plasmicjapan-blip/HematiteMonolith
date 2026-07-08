import { useEffect, useState } from "react";
import RefoundCommuterPassMemoOpener from "../components/RefoundCommuterPassMemoOpener";
import RefundTable from "../components/component/refoundTable";
import api from "../lib/api";

/* -----------------------------
   型定義（最低限動くための型）
----------------------------- */

type TransportLink = {
  id: string;
  direction: string;
  from: { id: string; name: string };
  to: { id: string; name: string };
};

type TransportCompany = {
  id: string;
  name: string;
};

type RouteSection = {
  type: string;
  move: string;
  line_name: string;
  from_time: string;
  to_time: string;
  distance: number;
  transport: {
    company?: TransportCompany;
    links: TransportLink[];
  };
};

type RouteData = {
  selectedStartRoute: { sections: RouteSection[] };
  selectedReturnRoute: { sections: RouteSection[] };
};

type SectionInfoItem = {
  start: string;
  goal: string;
  link: string;
  direction: string;
};

type RefundItem = {
  purchase_date: string;
  validity_months: number | string;
  validity_period: {
    start_date: string;
    end_date: string;
  };
  commuter_pass_price: number | string;
  refund_date: string;
  refund_amount: number | string;
  is_certain: boolean;
  charge: number | string;
  sections: any[];
};

type RefundCompany = {
  id: string;
  name: string;
};

/* -----------------------------
   コンポーネント本体
----------------------------- */

export default function RefoundCommuterPass() {
  const [routeData, setRouteData] = useState<RouteData | null>(null);

  const [start, setStart] = useState<any[]>([]);
  const [turn, setTurn] = useState<any[]>([]);
  const [sectionInfo, setSectionInfo] = useState<SectionInfoItem[]>([]);
  const [refundResult, setRefundResult] = useState<any>(null);
  const [refundCompany, setRefundCompany] = useState<RefundCompany | null>(null);
  const [company, setCompany] = useState<string>("");

  const [refundItem, setRefundItem] = useState<RefundItem | null>(null);

  /* -----------------------------
     refundItem の抽出
  ----------------------------- */
  useEffect(() => {
    if (refundResult?.items?.[0]) {
      setRefundItem(refundResult.items[0]);
    }
  }, [refundResult]);

  /* -----------------------------
     ルートデータ読み込み
  ----------------------------- */
  useEffect(() => {
    async function loadRoute() {
      const stored = JSON.parse(localStorage.getItem("me") || "{}");
      const me = stored._id;
      const res = await api.post("/auth/selectedRoute", { me });
      setRouteData(res.data);
    }
    loadRoute();
  }, []);

  /* -----------------------------
     行きの区間抽出
  ----------------------------- */
  useEffect(() => {
    if (!routeData) return;

    const trainStartSections = routeData.selectedStartRoute.sections
      .filter((s) => s.type === "move" && s.move.includes("train"))
      .map((s) => ({
        start: s.transport.links[0].from.id,
        goal: s.transport.links[0].to.id,
        line_name: s.line_name,
        line_id: s.transport.links[0].id,
        from: s.transport.links[0].from.name,
        to: s.transport.links[0].to.name,
        direction: s.transport.links[0].direction,
        from_time: s.from_time,
        to_time: s.to_time,
        distance: s.distance,
        companyName: s.transport.company?.name,
        company: s.transport.company?.id,
      }));

    setStart(trainStartSections);

    const trainReturnSections = routeData.selectedReturnRoute.sections
      .filter((s) => s.type === "move" && s.move.includes("train"))
      .map((s) => ({
        start: s.transport.links[0].from.id,
        goal: s.transport.links[0].to.id,
        line_name: s.line_name,
        line_id: s.transport.links[0].id,
        from: s.transport.links[0].from.name,
        to: s.transport.links[0].to.name,
        direction: s.transport.links[0].direction,
        from_time: s.from_time,
        to_time: s.to_time,
        distance: s.distance,
        companyName: s.transport.company?.name,
        company: s.transport.company?.id,
      }));

    setTurn(trainReturnSections);
  }, [routeData]);

  /* -----------------------------
     NAVITIME 払戻 API パラメータ
  ----------------------------- */
  const params = {
    validity_months: 6,
    purchase_date: "2026-03-30",
    start_date: "2026-04-01",
    refund_date: "2026-06-10",
    company: "00000004",
  };

  /* -----------------------------
     払戻 API 呼び出し
  ----------------------------- */
  useEffect(() => {
    if (sectionInfo.length !== 2) return;

    let isCancelled = false;

    async function load() {
      const url =
        `http://localhost:5050/api/navitime/refund?` +
        `section_info=${encodeURIComponent(JSON.stringify(sectionInfo))}` +
        `&validity_months=${params.validity_months}` +
        `&purchase_date=${params.purchase_date}` +
        `&start_date=${params.start_date}` +
        `&refund_date=${params.refund_date}` +
        `&company=${company}`;

      const res = await fetch(url);
      const json = await res.json();
      if (!isCancelled) setRefundResult(json);

      const companyRes = await fetch(
        `http://localhost:5050/api/company/${company}`
      );
      const companyJson = await companyRes.json();
      if (!isCancelled) setRefundCompany(companyJson);
    }

    load();

    return () => {
      isCancelled = true;
    };
  }, [sectionInfo, company]);

  /* -----------------------------
     UI
  ----------------------------- */
  return (
    <>
      <RefoundCommuterPassMemoOpener />

      <h2>行き</h2>
      {start.map((section, index) => (
        <div
          key={index}
          onClick={() => {
            setSectionInfo((prev) => [
              {
                start: section.start,
                goal: section.goal,
                link: section.line_id,
                direction: section.direction,
              },
              prev[1] ?? {
                start: "",
                goal: "",
                link: "",
                direction: "",
              },
            ]);
            setCompany(section.company);
          }}
        >
          <p>路線名: {section.line_name}</p>
          <p>会社: {section.company}</p>
          <p>区間: {section.from} → {section.to}</p>
          <p>時間: {section.from_time} → {section.to_time}</p>
        </div>
      ))}

      <h2>帰り</h2>
      {turn.map((section, index) => (
        <div
          key={index}
          onClick={() =>
            setSectionInfo((prev) => [
              prev[0] ?? {
                start: "",
                goal: "",
                link: "",
                direction: "",
              },
              {
                start: section.start,
                goal: section.goal,
                link: section.line_id,
                direction: section.direction,
              },
            ])
          }
        >
          <p>路線名: {section.line_name}</p>
          <p>会社: {section.company}</p>
          <p>区間: {section.from} → {section.to}</p>
          <p>時間: {section.from_time} → {section.to_time}</p>
        </div>
      ))}

      {refundResult && refundResult.items && (
        <div>
          <h2>リクエスト情報</h2>
          <table>
            <tbody>
              <tr>
                <th>区間情報</th>
                <td>
                  {sectionInfo.map((s, i) =>
                    s ? (
                      <div key={i}>
                        {s.start} → {s.goal}（line: {s.link}, direction: {s.direction}）
                      </div>
                    ) : null
                  )}
                </td>
              </tr>
              <tr>
                <th>会社名</th>
                <td>{refundCompany?.name}</td>
              </tr>
            </tbody>
          </table>

          {refundItem && (
            <RefundTable
              item={refundItem}
              onChange={(updated) => setRefundItem(updated)}
            />
          )}
        </div>
      )}
    </>
  );
}
