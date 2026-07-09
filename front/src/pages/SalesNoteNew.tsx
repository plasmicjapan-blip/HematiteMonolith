import { useState, useEffect } from "react";
import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useAuthStore } from "../store/auth";
import type { User } from "../types/User";



export default function SalesNoteNew() {
  type Customer = {
  id: number;
  name: string;
};

type Project = {
  id: number;
  title: string;
};

type SalesNoteForm = {
  title: string;
  content: string;
  customerId: string;
  projectId: string;
  nextAction: string;
};

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  const [form, setForm] = useState<SalesNoteForm>({
    title: "",
    content: "",
    customerId: "",
    projectId: "",
    nextAction: "",
  });

  useEffect(() => {
    // 本来は API から取得
    setCustomers([
      { id: 1, name: "霧島フードサービス" },
      { id: 2, name: "さつま物流" },
    ]);

    setProjects([
      { id: 1, title: "定期配送契約" },
      { id: 2, title: "スポット配送（鹿児島→熊本）" },
    ]);
  }, []);

  const update = (e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



const user = useAuthStore<User | null>((s) => s.user);

  const save = async () => {
    if (!form.title || !form.content) {
      alert("タイトルと内容は必須です");
      return;
    }
    console.log("payload:", {
  user_id: user?.user._id,
  title: form.title,
  content: form.content,
  customer_id: form.customerId ? Number(form.customerId) : null,
  project_id: form.projectId ? Number(form.projectId) : null,
  next_action: form.nextAction || null,
});

    const res = await fetch(import.meta.env.VITE_API_ORIGIN + "/api/sales/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id:1,
        title: form.title,
        content: form.content,
        customer_id: form.customerId ? Number(form.customerId) : null,
        project_id: form.projectId ? Number(form.projectId) : null,
        next_action: form.nextAction || null,
      }),
    });

    const data = await res.json();
    console.log("saved:", data);

    alert("営業メモを保存しました！");
  };


  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>新規営業メモ</SectionTitle>

      <Card>

        {/* タイトル */}
        <CardItem>
          <label>タイトル</label>
          <input
            name="title"
            value={form.title}
            onChange={update}
            placeholder="例：霧島フード：冷凍便の相談"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </CardItem>

        {/* 内容 */}
        <CardItem>
          <label>内容</label>
          <textarea
            name="content"
            value={form.content}
            onChange={update}
            placeholder="商談内容や相談事項を入力"
            rows={5}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </CardItem>

        {/* 顧客選択 */}
        <CardItem>
          <label>顧客</label>
          <select
            name="customerId"
            value={form.customerId}
            onChange={update}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">選択してください</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </CardItem>

        {/* 案件選択 */}
        <CardItem>
          <label>案件</label>
          <select
            name="projectId"
            value={form.projectId}
            onChange={update}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">選択してください</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </CardItem>

        {/* 次回アクション */}
        <CardItem>
          <label>次回アクション</label>
          <textarea
            name="nextAction"
            value={form.nextAction}
            onChange={update}
            placeholder="例：来週の打ち合わせで配送頻度を確定"
            rows={3}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </CardItem>

        {/* 保存ボタン */}
        <CardItem>
          <button
            onClick={save}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              background: "#0077cc",
              color: "white",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            保存する
          </button>
        </CardItem>

      </Card>
    </Container>
  );
}
