import { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  padding: 20px;
`;

const GanttRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
`;

const TaskLabel = styled.div`
  width: 120px;
`;

const Bar = styled.div`
  height: 24px;
  background: #00a0a0;
  border-radius: 6px;
  position: relative;
  cursor: grab;
`;

const Handle = styled.div`
  width: 8px;
  height: 100%;
  background: #007070;
  position: absolute;
  top: 0;
  cursor: ew-resize;
`;

const LeftHandle = styled(Handle)`
  left: 0;
`;

const RightHandle = styled(Handle)`
  right: 0;
`;

const AddButton = styled.button`
  padding: 8px 16px;
  background: #00a0a0;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 20px;
`;

export default function Schedule() {
  type GanttTask = {
  id: number;
  title: string;
  start: number;
  end: number;
};
const [tasks, setTasks] = useState<GanttTask[]>([
  { id: 1, title: "配線チェック", start: 1, end: 3 },
  { id: 2, title: "動作確認", start: 3, end: 5 },
  { id: 3, title: "写真撮影", start: 5, end: 6 },
]);

const handleDrag = (id: number, delta: number) => {
  setTasks((prev) =>
    prev.map((t) =>
      t.id === id ? { ...t, start: t.start + delta, end: t.end + delta } : t
    )
  );
};

const handleResize = (id: number, delta: number, side: "left" | "right") => {
  setTasks((prev) =>
    prev.map((t) => {
      if (t.id !== id) return t;
      if (side === "left") return { ...t, start: t.start + delta };
      if (side === "right") return { ...t, end: t.end + delta };
      return t;
    })
  );
};


  const addTask = () => {
    const newId = tasks.length + 1;
    setTasks([
      ...tasks,
      { id: newId, title: `新しい工程${newId}`, start: 2, end: 4 },
    ]);
  };

  return (
    <Container>
      <h1>工程表（本格編集版）</h1>

      {tasks.map((t) => {
        const width = (t.end - t.start) * 40;
        const marginLeft = t.start * 40;

        return (
          <GanttRow key={t.id}>
            <TaskLabel>{t.title}</TaskLabel>

            <Bar
              style={{ width, marginLeft }}
              draggable
              onDrag={(e) => handleDrag(t.id, e.movementX / 40)}
            >
              <LeftHandle
                onDrag={(e) => handleResize(t.id, e.movementX / 40, "left")}
                draggable
              />
              <RightHandle
                onDrag={(e) => handleResize(t.id, e.movementX / 40, "right")}
                draggable
              />
            </Bar>
          </GanttRow>
        );
      })}

      <AddButton onClick={addTask}>工程を追加する</AddButton>
    </Container>
  );
}
