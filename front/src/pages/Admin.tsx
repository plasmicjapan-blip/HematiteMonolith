import { useState } from "react";
type Form = {
  name: string;
  email: string;
  role: "staff" | "admin";
  site: string;
  password: string;
};


export default function Admin() {
const [form, setForm] = useState<Form>({
  name: "",
  email: "",
  role: "staff",
  site: "",
  password: "",
});
  // 入力変更
 const update = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm({ ...form, [key]: value });
  };

  // パスワード自動生成
  const generatePassword = () => {
    const pw = Math.random().toString(36).slice(-10);
    update("password", pw);
  };

  // 保存
  const saveUser = async () => {
    const res = await fetch("/api/admin/createUser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("職員を登録しました");
      setForm({ name: "", email: "", role: "staff", site: "", password: "" });
    } else {
      alert("登録に失敗しました");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>職員登録</h1>

      <div style={{ marginBottom: 12 }}>
        <label>名前</label><br />
        <input
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="例：山田太郎"
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>メールアドレス</label><br />
        <input
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="例：taro@example.com"
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>役割</label><br />
        <select
          value={form.role}
          onChange={(e) => update("role", e.target.value as "staff" | "admin")}
        >
          <option value="staff">一般職員</option>
          <option value="admin">管理者</option>
        </select>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>所属現場</label><br />
        <input
          value={form.site}
          onChange={(e) => update("site", e.target.value)}
          placeholder="例：◯◯ビル 10F"
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>初期パスワード</label><br />
        <input
          value={form.password}
          onChange={(e) => update("password", e.target.value)}
          placeholder="自動生成できます"
        />
        <button onClick={generatePassword} style={{ marginLeft: 8 }}>
          自動生成
        </button>
      </div>

      <button onClick={saveUser}>登録する</button>
    </div>
  );
}
