import { HomeGrid, Container, SectionTitle, Card, CardItem } from "../Styles/layout";

export default function Home() {
  return (
    <div style={{ padding: 16 }}>

      <HomeGrid>
        {/* 今日の移動（Google Map） */}
        <Container style={{ minHeight: 300 }}>
          <SectionTitle>今日の移動（リアルタイム）</SectionTitle>
          {/* <GoogleMap /> */}
          <div style={{ height: 250, background: "#eee", borderRadius: 8 }}>
            {/* GoogleMap を後で差し替え */}
          </div>
        </Container>

        {/* 車両稼働率（中サイズカード） */}
        <Container>
          <SectionTitle>車両稼働率</SectionTitle>
          <Card>
            <CardItem>稼働中：12 台</CardItem>
            <CardItem>待機中：3 台</CardItem>
            <CardItem>整備中：1 台</CardItem>
            <CardItem>今日の総走行距離：184 km</CardItem>
          </Card>
        </Container>
      </HomeGrid>

      <HomeGrid>
        {/* 積載率 */}
        <Container>
          <SectionTitle>積載率</SectionTitle>
          <Card>
            <CardItem>平均積載率：72%</CardItem>
            <CardItem>最大積載車両：トラック 12号（91%）</CardItem>
            <CardItem>未割当荷物：4 件</CardItem>
          </Card>
        </Container>

        {/* 勤怠管理 */}
        <Container>
          <SectionTitle>ドライバー勤怠</SectionTitle>
          <Card>
            <CardItem>出勤：18 名</CardItem>
            <CardItem>休憩中：2 名</CardItem>
            <CardItem>運転時間超過の可能性：1 名</CardItem>
            <CardItem>今日の総拘束時間：平均 6.2 時間</CardItem>
          </Card>
        </Container>
      </HomeGrid>

      {/* 通知一覧 */}
      <Container>
        <SectionTitle>通知</SectionTitle>
        <Card>
          <CardItem>新しい配車依頼が届きました</CardItem>
          <CardItem>ルート最適化の結果が更新されました</CardItem>
          <CardItem>ドライバー A さんが休憩に入りました</CardItem>
        </Card>
      </Container>

    </div>
  );
}
