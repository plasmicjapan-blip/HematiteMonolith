import LlamaChatBox from "./components/LlamaChatBox";
import {
  Container,
  SectionTitle,
  List,
  Item,
  StyledLink,
} from "../../Styles/table";
export default function UseLlama() {
  return (
    <Container>
      <SectionTitle>
        AIはローカル動作のものです
      </SectionTitle>
      <List>
        <Item>こちらではローカル運用専用でのAIです。</Item>
        <Item>尚、自然言語では弱いので、プロンプトを専用に作って戻り値を使用する予定です。</Item>
        <Item>日本語はできるので、お話ししてあげても大丈夫です。👇🏻👇🏻</Item>
        <Item>    
          <LlamaChatBox />
        </Item>
        <Item>
           <StyledLink to="/">戻る</StyledLink>
        </Item>
      </List>
    </Container>
  );
}
