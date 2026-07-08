import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useState } from "react";

type QuoteItem = {
  name: string;
  price: string;
};

type QuoteForm = {
  customer: string;
  title: string;
  amount: string;
  cost: string;
  memo: string;
  items: QuoteItem[];
};

export default function SalesQuoteNew() {
  const [form, setForm] = useState<QuoteForm>({
    customer: "",
    title: "",
    amount: "",
    cost: "",
    memo: "",
    items: [{ name: "", price: "" }],
  });

  // ★ 入力更新（顧客名・件名・金額など）
  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ★ 内訳項目の更新
  const updateItem = (
    index: number,
    field: "name" | "price",
    value: string
  ) => {
    const newItems = [...form.items];
    newItems[index][field] = value; // ← TS7053 が消える
    setForm({ ...form, items: newItems });
  };

  const addItem = () => {
    setForm({
      ...form,
      items: [...form.items, { name: "", price: "" }],
    });
  };

  const save = () => {
    alert("見積を作成しました（API接続予定）");
    window.location.href = "/sales/quotes";
  };

  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>新規見積作成</SectionTitle>

      <Card>
        {/* 顧客 */}
        <CardItem>
          <label>顧客名</label>
          <input
            name="customer"
            value={form.customer}
            onChange={update}
            placeholder="例：霧島フードサービス"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </CardItem>

        {/* 件名 */}
        <CardItem>
          <label>件名</label>
          <input
            name="title"
            value={form.title}
            onChange={update}
            placeholder="例：定期配送契約"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </CardItem>

        {/* 見積金額 */}
        <CardItem>
          <label>見積金額（税抜）</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={update}
            placeholder="例：320000"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </CardItem>

        {/* 原価 */}
        <CardItem>
          <label>原価</label>
          <input
            type="number"
            name="cost"
            value={form.cost}
            onChange={update}
            placeholder="例：210000"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </CardItem>

        {/* 内訳 */}
        <SectionTitle style={{ marginTop: 16 }}>内訳</SectionTitle>

        {form.items.map((item, idx) => (
          <CardItem key={idx}>
            <input
              value={item.name}
              onChange={(e) => updateItem(idx, "name", e.target.value)}
              placeholder="項目名（例：配送費）"
              style={{
                width: "60%",
                padding: "10px",
                marginRight: "6px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
            <input
              type="number"
              value={item.price}
              onChange={(e) => updateItem(idx, "price", e.target.value)}
              placeholder="金額"
              style={{
                width: "35%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          </CardItem>
        ))}

        <CardItem>
          <button
            onClick={addItem}
            style={{
              padding: "8px 12px",
              background: "#444",
              color: "white",
              borderRadius: "6px",
            }}
          >
            ＋ 内訳を追加
          </button>
        </CardItem>

        {/* メモ */}
        <CardItem>
          <label>メモ</label>
          <textarea
            name="memo"
            value={form.memo}
            onChange={update}
            placeholder="補足事項など"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              minHeight: "80px",
            }}
          />
        </CardItem>

        {/* 保存 */}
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
