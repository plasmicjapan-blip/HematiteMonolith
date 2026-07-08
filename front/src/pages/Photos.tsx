import { useEffect, useState } from "react";
import {
  PhotosContainer,
  UploadBox,
  PhotosGrid,
  PhotoCard,
  BeforeAfterContainer,
  BeforeAfterBox
} from "../Styles/layout";

type Photo = {
  id: number;
  site: string;
  url: string;
  date: string;
};

type BeforeAfter = {
  before: string;
  after: string;
};

export default function Photos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [beforeAfter, setBeforeAfter] = useState<BeforeAfter | null>(null);

  useEffect(() => {
    const mockPhotos: Photo[] = [
      { id: 1, site: "◯◯ビル 10F", url: "https://placehold.co/600x400", date: "2026-07-06" },
      { id: 2, site: "◯◯ビル 10F", url: "https://placehold.co/600x400", date: "2026-07-06" },
      { id: 3, site: "△△マンション", url: "https://placehold.co/600x400", date: "2026-07-05" },
    ];

    const mockBeforeAfter: BeforeAfter = {
      before: "https://placehold.co/600x400?text=Before",
      after: "https://placehold.co/600x400?text=After",
    };

    setPhotos(mockPhotos);
    setBeforeAfter(mockBeforeAfter);
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newPhoto: Photo = {
      id: photos.length + 1,
      site: "◯◯ビル 10F",
      url: URL.createObjectURL(file),
      date: "2026-07-06",
    };

    setPhotos([newPhoto, ...photos]);
  };

  return (
    <PhotosContainer>
      <h1>写真管理</h1>

      <UploadBox>
        <h3>写真アップロード</h3>
        <input type="file" accept="image/*" onChange={handleUpload} />
      </UploadBox>

      <h2>現場別一覧</h2>
      <PhotosGrid>
        {photos.map((p) => (
          <PhotoCard key={p.id}>
            <img
              src={p.url}
              alt=""
              style={{ width: "100%", borderRadius: 8 }}
            />
            <p style={{ marginTop: 8, fontSize: 14 }}>{p.site}</p>
            <p style={{ fontSize: 12, color: "#666" }}>{p.date}</p>
          </PhotoCard>
        ))}
      </PhotosGrid>

      <h2 style={{ marginTop: 30 }}>Before / After</h2>

      {beforeAfter && (
        <BeforeAfterContainer>
          <BeforeAfterBox>
            <h3>Before</h3>
            <img
              src={beforeAfter.before}
              alt="before"
              style={{ width: "100%", borderRadius: 8 }}
            />
          </BeforeAfterBox>

          <BeforeAfterBox>
            <h3>After</h3>
            <img
              src={beforeAfter.after}
              alt="after"
              style={{ width: "100%", borderRadius: 8 }}
            />
          </BeforeAfterBox>
        </BeforeAfterContainer>
      )}
    </PhotosContainer>
  );
}
