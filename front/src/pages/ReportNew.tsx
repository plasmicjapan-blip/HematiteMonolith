import { useState } from "react";
import {
  ReportNewContainer,
  ReportNewForm,
  ReportPreviewGrid,
  ReportPreviewImage
} from "../Styles/layout";

export default function ReportNew() {
  const [site, setSite] = useState("");
  const [task, setTask] = useState("");
  const [content, setContent] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  // ★ 模擬データ（現場一覧）
  const mockSites = [
    { id: 1, name: "◯◯ビル 10F" },
    { id: 2, name: "△△マンション" },
    { id: 3, name: "本社ビル" },
  ];

  // ★ 模擬データ（工程一覧）
  const mockTasks = [
    { id: 1, title: "配線チェック" },
    { id: 2, title: "動作確認" },
    { id: 3, title: "写真撮影" },
  ];


const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const filesList = e.target.files;
  if (!filesList) return;

  const selected = Array.from(filesList);
  setFiles(selected);
};


  const handleSave = () => {
    const report = {
      id: Date.now(),
      site,
      task,
      content,
      photos: files.map((f) => URL.createObjectURL(f)),
      date: "2026-07-06",
    };

    console.log("保存される日報:", report);
    alert("日報を送信しました（模擬保存）");

    setSite("");
    setTask("");
    setContent("");
    setFiles([]);
  };

  return (
    <ReportNewContainer>
      <h1>日報作成</h1>

      <ReportNewForm>
        {/* 現場選択 */}
        <label>現場を選択</label>
        <select
          value={site}
          onChange={(e) => setSite(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 16 }}
        >
          <option value="">選択してください</option>
          {mockSites.map((s) => (
            <option key={s.id} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>

        {/* 工程選択 */}
        <label>工程を選択</label>
        <select
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 16 }}
        >
          <option value="">選択してください</option>
          {mockTasks.map((t) => (
            <option key={t.id} value={t.title}>
              {t.title}
            </option>
          ))}
        </select>

        {/* 作業内容 */}
        <label>作業内容</label>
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
            marginBottom: 16,
          }}
        />

        {/* 写真添付 */}
        <label>写真を添付（複数可）</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleUpload}
          style={{ marginBottom: 16 }}
        />

        {/* プレビュー */}
        {files.length > 0 && (
          <>
            <h3>プレビュー</h3>
            <ReportPreviewGrid>
              {files.map((file, idx) => (
                <ReportPreviewImage
                  key={idx}
                  src={URL.createObjectURL(file)}
                  alt="preview"
                />
              ))}
            </ReportPreviewGrid>
          </>
        )}

        <button
          onClick={handleSave}
          style={{
            marginTop: 20,
            padding: "10px 20px",
            background: "#00a0a0",
            color: "white",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
          }}
        >
          日報を送信
        </button>
      </ReportNewForm>
    </ReportNewContainer>
  );
}
