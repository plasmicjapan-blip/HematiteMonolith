import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useState } from "react";

export default function NewSalesProject() {
  const [title, setTitle] = useState("");
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [status, setStatus] = useState("見積中");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = () => {
    const payload = {
      title,
      customer,
      amount,
      status,
      deadline,
    };

    console.log("送信データ:", payload);

    // Axum API に POST する想定
    // fetch("/api/sales/projects", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
    // }).then(() => {
    //   window.location.href = "/assets/sales/projects";
    // });
  };

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>新規案件作成</SectionTitle>

      <Card style={{ padding: 16 }}>
        <CardItem>
          案件名：
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </CardItem>

        <CardItem>
          顧客：
          <input
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </CardItem>

        <CardItem>
          金額（円）：
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            style={{ width: "100%", padding: 8 }}
          />
        </CardItem>

        <CardItem>
          ステータス：
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          >
            <option value="見積中">見積中</option>
            <option value="受注">受注</option>
            <option value="失注">失注</option>
          </select>
        </CardItem>

        <CardItem>
          納期：
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </CardItem>

        <CardItem style={{ marginTop: 16 }}>
          <button
            onClick={handleSubmit}
            style={{ padding: "8px 16px", fontSize: 16 }}
          >
            作成する
          </button>
        </CardItem>
      </Card>
    </Container>
  );
}
