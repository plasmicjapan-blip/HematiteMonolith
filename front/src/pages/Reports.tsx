import { useEffect, useState } from "react";
import {
  ReportsContainer,
  ReportForm,
  ReportsList,
  ReportCard
} from "../Styles/layout";

type Report = {
  id: number;
  site: string;
  task: string;
  date: string;
  content: string;
  photo: string | null;
};

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [content, setContent] = useState<string>("");
  const [photo, setPhoto] = useState<File | null>(null);

  useEffect(() => {
    const mockReports: Report[] = [
      {
        id: 1,
        site: "◯◯ビル 10F",
        task: "配線チェック",
        date: "2026-07-06",
        content: "配線チェックを実施しました。問題なし。",
        photo: "https://placehold.co/600x400",
      },
      {
        id: 2,
        site: "△△マンション",
        task: "写真撮影",
        date: "2026-07-05",
        content: "写真撮影を行いました。",
        photo: "https://placehold.co/600x400",
      },
    ];

    setReports(mockReports);
  }, []);

  const handleSubmit = () => {
    const newReport: Report = {
      id: reports.length + 1,
      site: "◯◯ビル 10F",
      task: "動作確認",
      date: "2026-07-06",
      content,
      photo: photo ? URL.createObjectURL(photo) : null,
    };

    setReports([newReport, ...reports]);
    setContent("");
    setPhoto(null);
  };

  return (
    <ReportsContainer>
      <h1>日報</h1>

      <ReportForm>
        <h3>日報を書く</h3>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="今日の作業内容を入力"
          style={{
            width: "100%",
            height: 120,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
            marginBottom: 12,
          }}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const files = e.target.files;
            if (files && files[0]) {
              setPhoto(files[0]);
            }
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            marginTop: 12,
            padding: "8px 16px",
            background: "#00a0a0",
            color: "white",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
          }}
        >
          日報を送信
        </button>
      </ReportForm>

      <h2>日報一覧</h2>
      <ReportsList>
        {reports.map((r) => (
          <ReportCard key={r.id}>
            <p><strong>{r.date}</strong></p>
            <p>現場：{r.site}</p>
            <p>工程：{r.task}</p>
            <p style={{ marginTop: 8 }}>{r.content}</p>

            {r.photo && (
              <img
                src={r.photo}
                alt=""
                style={{ width: "100%", borderRadius: 8, marginTop: 12 }}
              />
            )}
          </ReportCard>
        ))}
      </ReportsList>
    </ReportsContainer>
  );
}
