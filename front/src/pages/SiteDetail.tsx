import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  SiteDetailContainer,
  SiteDetailTitle,
  SiteDetailAddress,
  Tabs,
  TabButton,
  TabContent,
  StaffCard
} from "../Styles/layout";

export default function SiteDetail() {
  type SiteDetailType = {
  id: string | undefined;
  name: string;
  address: string;
  staff: { id: number; name: string; role: string }[];
  tasks: { id: number; title: string; time: string }[];
  photos: { id: number; url: string }[];
  reports: { id: number; date: string; content: string }[];
};

  const { id } = useParams();
  const [site, setSite] = useState<SiteDetailType | null>(null);
  const [tab, setTab] = useState("staff"); // 初期タブ

//   useEffect(() => {
//     fetch(`/api/sites/${id}`)
//       .then((res) => res.json())
//       .then((data) => setSite(data));
//   }, [id]);
  useEffect(() => {
    // ★ 模擬データ
    const mock: SiteDetailType = {
      id,
      name: "◯◯ビル 10F",
      address: "東京都新宿区西新宿2-8-1",
      staff: [
        { id: 1, name: "山田太郎", role: "主任" },
        { id: 2, name: "佐藤花子", role: "スタッフ" },
      ],
      tasks: [
        { id: 1, title: "配線チェック", time: "09:00" },
        { id: 2, title: "動作確認", time: "11:00" },
      ],
      photos: [
        { id: 1, url: "https://placehold.co/600x400" },
        { id: 2, url: "https://placehold.co/600x400" },
      ],
      reports: [
        { id: 1, date: "2026-07-06", content: "配線チェックを実施しました。" },
        { id: 2, date: "2026-07-05", content: "動作確認を行いました。" },
      ],
    };

    setSite(mock);
  }, [id]);
  if (!site) return <div>Loading...</div>;

  return (
    <SiteDetailContainer>
      <SiteDetailTitle>{site.name}</SiteDetailTitle>
      <SiteDetailAddress>{site.address}</SiteDetailAddress>

      {/* Google Maps */}
      <iframe
        width="100%"
        height="300"
        style={{ borderRadius: 12 }}
        loading="lazy"
        src={`https://www.google.com/maps?q=${encodeURIComponent(
          site.address
        )}&output=embed`}
      />

      {/* タブ */}
      <Tabs>
        <TabButton
          className={tab === "staff" ? "active" : ""}
          onClick={() => setTab("staff")}
        >
          担当者
        </TabButton>

        <TabButton
          className={tab === "tasks" ? "active" : ""}
          onClick={() => setTab("tasks")}
        >
          工程
        </TabButton>

        <TabButton
          className={tab === "photos" ? "active" : ""}
          onClick={() => setTab("photos")}
        >
          写真
        </TabButton>

        <TabButton
          className={tab === "reports" ? "active" : ""}
          onClick={() => setTab("reports")}
        >
          日報
        </TabButton>
      </Tabs>

      {/* タブの中身 */}
      <TabContent>
        {tab === "staff" && (
          <>
            {site.staff.map((s) => (
              <StaffCard key={s.id}>
                <p><strong>{s.name}</strong></p>
                <p>{s.role}</p>
              </StaffCard>
            ))}
          </>
        )}

        {tab === "tasks" && (
          <div>
            {site.tasks.map((t) => (
              <StaffCard key={t.id}>
                <p><strong>{t.title}</strong></p>
                <p>{t.time}</p>
              </StaffCard>
            ))}
          </div>
        )}

        {tab === "photos" && (
          <div>
            {site.photos.map((p) => (
              <img
                key={p.id}
                src={p.url}
                alt=""
                style={{ width: "100%", borderRadius: 8, marginBottom: 12 }}
              />
            ))}
          </div>
        )}

        {tab === "reports" && (
          <div>
            {site.reports.map((r) => (
              <StaffCard key={r.id}>
                <p><strong>{r.date}</strong></p>
                <p>{r.content}</p>
              </StaffCard>
            ))}
          </div>
        )}
      </TabContent>
    </SiteDetailContainer>
  );
}
