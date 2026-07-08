import {
  SettingsContainer,
  SettingsCard,
  SettingsTitle,
  SettingsInput,
  SettingsSelect,
  SettingsButton
} from "../Styles/layout";
import { useState } from "react";

export default function Settings() {
  // 模擬データ
  const mockSites = ["◯◯ビル 10F", "△△マンション", "本社ビル"];
  const mockTasks = ["配線チェック", "動作確認", "写真撮影"];

  // 状態
  const [username, setUsername] = useState("山田太郎");
  const [email, setEmail] = useState("test@example.com");
  const [notify, setNotify] = useState(true);
  const [defaultSite, setDefaultSite] = useState("");
  const [defaultTask, setDefaultTask] = useState("");
  const [theme, setTheme] = useState("dark");

  const save = () => {
    const settings = {
      username,
      email,
      notify,
      defaultSite,
      defaultTask,
      theme,
    };

    console.log("保存される設定:", settings);
    alert("設定を保存しました（模擬保存）");
  };

  return (
    <SettingsContainer>
      <h1>設定</h1>

      {/* ユーザー設定 */}
      <SettingsCard>
        <SettingsTitle>ユーザー設定</SettingsTitle>

        <SettingsInput
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="名前"
        />

        <SettingsInput
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="メールアドレス"
        />
      </SettingsCard>

      {/* 通知設定 */}
      <SettingsCard>
        <SettingsTitle>通知設定</SettingsTitle>

        <SettingsSelect
          value={notify ? "on" : "off"}
          onChange={(e) => setNotify(e.target.value === "on")}
        >
          <option value="on">通知オン</option>
          <option value="off">通知オフ</option>
        </SettingsSelect>
      </SettingsCard>

      {/* 現場設定 */}
      <SettingsCard>
        <SettingsTitle>現場設定</SettingsTitle>

        <SettingsSelect
          value={defaultSite}
          onChange={(e) => setDefaultSite(e.target.value)}
        >
          <option value="">選択してください</option>
          {mockSites.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </SettingsSelect>
      </SettingsCard>

      {/* 工程設定 */}
      <SettingsCard>
        <SettingsTitle>工程設定</SettingsTitle>

        <SettingsSelect
          value={defaultTask}
          onChange={(e) => setDefaultTask(e.target.value)}
        >
          <option value="">選択してください</option>
          {mockTasks.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </SettingsSelect>
      </SettingsCard>

      {/* アプリ設定 */}
      <SettingsCard>
        <SettingsTitle>アプリ設定</SettingsTitle>

        <SettingsSelect
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="dark">ダーク（Clover40）</option>
          <option value="light">ライト</option>
        </SettingsSelect>
      </SettingsCard>

      <SettingsButton onClick={save}>保存する</SettingsButton>
    </SettingsContainer>
  );
}
