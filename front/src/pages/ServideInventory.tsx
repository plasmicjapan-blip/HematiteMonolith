import { Container, SectionTitle, Card, CardItem } from "../Styles/layout";
import { useEffect, useState } from "react";

export default function ServiceInventory() {
  type RoomStatus = {
  name: string;
  status: string;
};

type Amenity = {
  name: string;
  stock: number;
};

type Food = {
  name: string;
  stock: number;
};

type CleaningStatus = {
  room: string;
  status: string;
};

type Inventory = {
  rooms: RoomStatus[];
  amenities: Amenity[];
  foods: Food[];
  cleaning: CleaningStatus[];
};

  const [inventory, setInventory] = useState<Inventory>({
    rooms: [],
    amenities: [],
    foods: [],
    cleaning: []
  });

  useEffect(() => {
    setInventory({
      rooms: [
        { name: "和室A", status: "空室" },
        { name: "洋室B", status: "予約済み" },
        { name: "大広間", status: "清掃中" },
      ],
      amenities: [
        { name: "タオル", stock: 120 },
        { name: "歯ブラシ", stock: 80 },
        { name: "シャンプー", stock: 45 },
      ],
      foods: [
        { name: "卵", stock: 60 },
        { name: "牛乳", stock: 20 },
        { name: "パン", stock: 40 },
      ],
      cleaning: [
        { room: "和室A", status: "完了" },
        { room: "洋室B", status: "未完了" },
        { room: "大広間", status: "作業中" },
      ]
    });
  }, []);


  return (
    <Container style={{ padding: 16 }}>
      <SectionTitle>在庫管理</SectionTitle>

      {/* 部屋在庫 */}
      <Card>
        <SectionTitle>部屋在庫</SectionTitle>
        {inventory.rooms.map((r, idx) => (
          <CardItem key={idx}>{r.name}：{r.status}</CardItem>
        ))}
      </Card>

      {/* アメニティ */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>アメニティ在庫</SectionTitle>
        {inventory.amenities.map((a, idx) => (
          <CardItem key={idx}>{a.name}：{a.stock} 個</CardItem>
        ))}
      </Card>

      {/* 食材 */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>食材在庫</SectionTitle>
        {inventory.foods.map((f, idx) => (
          <CardItem key={idx}>{f.name}：{f.stock} 個</CardItem>
        ))}
      </Card>

      {/* 清掃ステータス */}
      <Card style={{ marginTop: 16 }}>
        <SectionTitle>清掃ステータス</SectionTitle>
        {inventory.cleaning.map((c, idx) => (
          <CardItem key={idx}>{c.room}：{c.status}</CardItem>
        ))}
      </Card>
    </Container>
  );
};
