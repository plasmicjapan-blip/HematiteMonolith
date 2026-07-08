import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  SitesContainer,
  SitesGrid,
  SiteCard,
  SiteTitle,
  SiteAddress,
  SiteInfo,
  DetailLink
} from "../Styles/layout";

export default function Sites() {
  type Site = {
  id: number;
  name: string;
  address: string;
  staffCount: number;
  todayTasks: number;
  photoCount: number;
};

  const [sites, setSites] = useState<Site[]>([]);

  useEffect(() => {
    fetch("/api/sites")
      .then((res) => res.json())
      .then((data) => setSites(data));
  }, []);
  useEffect(() => {
    // ★ 模擬データ（API の代わり）
    const mock  :Site[] = [
      {
        id: 1,
        name: "◯◯ビル 10F",
        address: "東京都新宿区西新宿2-8-1",
        staffCount: 5,
        todayTasks: 3,
        photoCount: 12,
      },
      {
        id: 2,
        name: "△△マンション",
        address: "東京都渋谷区渋谷1-1-1",
        staffCount: 3,
        todayTasks: 1,
        photoCount: 4,
      },
      {
        id: 3,
        name: "本社ビル",
        address: "東京都港区南青山3-3-3",
        staffCount: 10,
        todayTasks: 5,
        photoCount: 20,
      },
    ];

    setSites(mock);
  }, []);
  return (
    <SitesContainer>
      <h1>現場一覧</h1>

      <SitesGrid>
        {sites.map((site) => (
          <SiteCard key={site.id}>
            <SiteTitle>{site.name}</SiteTitle>
            <SiteAddress>{site.address}</SiteAddress>

            {/* Google Maps */}
            <iframe
              width="100%"
              height="150"
              style={{ borderRadius: 8 }}
              loading="lazy"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                site.address
              )}&output=embed`}
            />

            <SiteInfo>
              <p>担当者: {site.staffCount} 名</p>
              <p>今日の工程: {site.todayTasks} 件</p>
              <p>写真: {site.photoCount} 枚</p>
            </SiteInfo>

        <DetailLink as={Link} to={`/sites/${site.id}`}>
            詳細を見る →
        </DetailLink>

          </SiteCard>
        ))}
      </SitesGrid>
    </SitesContainer>
  );
}
