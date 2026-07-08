import { useEffect, useState } from "react";
import {
  TasksContainer,
  TaskCard,
  TaskTitle,
  TaskInfo,
  TaskStatus
} from "../Styles/layout";

export default function Tasks() {
  type Task = {
  id: number;
  site: string;
  title: string;
  time: string;
  staff: string;
  status: "doing" | "pending" | "done";
};

  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    // ★ 模擬データ
    const mock: Task[] = [
      {
        id: 1,
        site: "◯◯ビル 10F",
        title: "配線チェック",
        time: "09:00",
        staff: "山田太郎",
        status: "doing",
      },
      {
        id: 2,
        site: "◯◯ビル 10F",
        title: "動作確認",
        time: "11:00",
        staff: "佐藤花子",
        status: "pending",
      },
      {
        id: 3,
        site: "△△マンション",
        title: "写真撮影",
        time: "13:00",
        staff: "田中一郎",
        status: "done",
      },
    ];

    setTasks(mock);
  }, []);

  return (
    <TasksContainer>
      <h1>今日の工程</h1>

      {tasks.map((t) => (
        <TaskCard key={t.id}>
          <TaskTitle>{t.title}</TaskTitle>

          <TaskInfo>
            <p>現場：{t.site}</p>
            <p>時間：{t.time}</p>
            <p>担当者：{t.staff}</p>
          </TaskInfo>

          <TaskStatus status={t.status}>
            {t.status === "done"
              ? "完了"
              : t.status === "doing"
              ? "作業中"
              : "未着手"}
          </TaskStatus>
        </TaskCard>
      ))}
    </TasksContainer>
  );
}
