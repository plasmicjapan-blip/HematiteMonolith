import { useEffect, useState } from "react";
import {
  DailyContainer,
  DailyDatePicker,
  DailyTaskCard,
  DailyTaskTitle,
  DailyTaskInfo,
  DailyTaskStatus
} from "../Styles/layout";

type DailyTask = {
  id: number;
  site: string;
  title: string;
  time: string;
  staff: string;
  status: "doing" | "pending" | "done";
  date: string;
};

export default function Daily() {
  const [date, setDate] = useState("2026-07-06");
  const [tasks, setTasks] = useState<DailyTask[]>([]);

  useEffect(() => {
    const mock: DailyTask[] = [
      {
        id: 1,
        site: "◯◯ビル 10F",
        title: "配線チェック",
        time: "09:00",
        staff: "山田太郎",
        status: "doing",
        date: "2026-07-06",
      },
      {
        id: 2,
        site: "◯◯ビル 10F",
        title: "動作確認",
        time: "11:00",
        staff: "佐藤花子",
        status: "pending",
        date: "2026-07-06",
      },
      {
        id: 3,
        site: "△△マンション",
        title: "写真撮影",
        time: "13:00",
        staff: "田中一郎",
        status: "done",
        date: "2026-07-05",
      },
    ];

    setTasks(mock.filter((t) => t.date === date));
  }, [date]);

  return (
    <DailyContainer>
      <h1>日別工程（Daily Schedule）</h1>

      <DailyDatePicker
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      {tasks.length === 0 && <p>この日の工程はありません。</p>}

      {tasks.map((t) => (
        <DailyTaskCard key={t.id}>
          <DailyTaskTitle>{t.title}</DailyTaskTitle>

          <DailyTaskInfo>
            <p>現場：{t.site}</p>
            <p>時間：{t.time}</p>
            <p>担当者：{t.staff}</p>
          </DailyTaskInfo>

          <DailyTaskStatus status={t.status}>
            {t.status === "done"
              ? "完了"
              : t.status === "doing"
              ? "作業中"
              : "未着手"}
          </DailyTaskStatus>
        </DailyTaskCard>
      ))}
    </DailyContainer>
  );
}
