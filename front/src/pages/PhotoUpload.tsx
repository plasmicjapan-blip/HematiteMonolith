import { useState } from "react";
import {
  PhotoUploadContainer,
  PhotoUploadForm,
  PreviewGrid,
  PreviewImage
} from "../Styles/layout";

export default function PhotoUpload() {
  const [site, setSite] = useState<string>("");
  const [task, setTask] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);

  const mockSites = [
    { id: 1, name: "◯◯ビル 10F" },
    { id: 2, name: "△△マンション" },
    { id: 3, name: "本社ビル" },
  ];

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
    const uploaded = files.map((file) => ({
      id: Date.now(),
      site,
      task,
      url: URL.createObjectURL(file),
      date: "2026-07-06",
    }));

    console.log("保存される写真:", uploaded);
    alert("写真をアップロードしました（模擬保存）");

    setFiles([]);
    setSite("");
    setTask("");
  };

  return (
    <PhotoUploadContainer>
      <h1>写真アップロード</h1>

      <PhotoUploadForm>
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

        {/* 写真アップロード */}
        <label>写真を選択（複数可）</label>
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
            <PreviewGrid>
              {files.map((file, idx) => (
                <PreviewImage
                  key={idx}
                  src={URL.createObjectURL(file)}
                  alt="preview"
                />
              ))}
            </PreviewGrid>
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
          保存する
        </button>
      </PhotoUploadForm>
    </PhotoUploadContainer>
  );
}
