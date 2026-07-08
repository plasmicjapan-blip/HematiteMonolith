import { useState } from "react";
import StartHome from "./start/StartHome";
import Transit from "./Transit";
import GoalHome from "./goal/GoalHome";
import { ItemCard } from "../Styles/address";
import { Container, SectionTitle, List, Item, StyledLink } from "../Styles/table";

type AddressItem = {
  code: string;
  name: string;
  coord: { lat: number; lon: number };
};

export default function Navitime() {
  const [selectedStartAddress, setSelectedStartAddress] = useState<AddressItem | null>(null);
  const [selectedGoalAddress, setSelectedGoalAddress] = useState<AddressItem | null>(null);

  const visibleTransit = () => {
    if (selectedStartAddress && selectedGoalAddress) {
      return <Transit />;
    }
    return <div>上から移動を選んでください。</div>;
  };

  return (
    <Container>
      <SectionTitle>始点・終点までの最短距離と所要時間（分）を表示</SectionTitle>

      <List>
        <Item>ここでは最短ルートはご自身で選んでいただきたく思います。</Item>
        <Item>バス停・駅名入力による一般的な経路表示はこちらで検索いただけるかと思われます。</Item>
        <Item>利用区間の料金表示（定期券の金額を参照）についてもこちらで確認いただけます。</Item>

        <Item>
          <ItemCard selected={false}>
            {selectedStartAddress && !selectedGoalAddress && (
              <div>スタート地点：{selectedStartAddress.name}</div>
            )}

            {!selectedStartAddress && (
              <StartHome setSelectedStartAddress={setSelectedStartAddress} />
            )}

            {selectedGoalAddress && !selectedStartAddress && (
              <div>ゴール地点：{selectedGoalAddress.name}</div>
            )}

            {!selectedGoalAddress && (
              <GoalHome setSelectedGoalAddress={setSelectedGoalAddress} />
            )}

            {visibleTransit()}
          </ItemCard>
        </Item>

        <Item>
          <StyledLink to="/">戻る</StyledLink>
        </Item>
      </List>
    </Container>
  );
}
