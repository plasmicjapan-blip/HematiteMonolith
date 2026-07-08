import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      // アカウント作成 API
      await api.post("/auth/register", { name,email, password });

      // 成功したらログイン画面へ
      navigate("/login");
    } catch (err: any) {
      const msg = err?.response?.data?.msg || err?.message || "SignUp failed";
      setError(msg);
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>アカウント作成</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>名前</label>
          <br />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="name"
            required
          />
        </div>

        <div>
          <label>メール</label>
          <br />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>パスワード</label>
          <br />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
          />
        </div>

        {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}

        <div style={{ marginTop: 12 }}>
          <button type="submit">アカウント作成</button>
        </div>
      </form>
    </div>
  );
}