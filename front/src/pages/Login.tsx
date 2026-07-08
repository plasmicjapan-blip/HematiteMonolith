import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { FormWrapper, Button, Input, Field } from "../Styles/input";
import { useAuthStore } from "../store/auth";
import LoginLayout from "../components/component/LoginLayout";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const loginState = useAuthStore((s) => s.login);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });
      const token = res.data.token;

      loginState(null, token);
      localStorage.setItem("token", token);

      const me = await api.get("/auth/me");
      loginState(me.data, token);

      navigate("/");
    } catch (err) {
      setError("Login failed");
    }
  };

  return (
    <LoginLayout>
      <FormWrapper
        style={{
          padding: 24,
          width: "100%",
          maxWidth: 420,
          background: "#fff",
          borderRadius: 12,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 16 }}>ログイン</h2>

        <form onSubmit={handleSubmit}>
          <Field>
            <label>メール</label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
          </Field>

          <Field style={{ marginTop: 12 }}>
            <label>パスワード</label>
            <Input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
            />
          </Field>

          {error && (
            <div style={{ color: "red", marginTop: 12 }}>{error}</div>
          )}

          <Field style={{ marginTop: 20 }}>
            <Button type="submit" style={{ width: "100%" }}>
              ログイン
            </Button>
          </Field>
        </form>
      </FormWrapper>
    </LoginLayout>
  );
}
