import { useState, } from "react";
import { Container, SectionTitle, List, Item } from "../../Styles/table";
import TrainNavitimeComponent from "./component/trainNavitimeComponent";

export default function RouteTransit() {
  const [start, setStart] = useState("");
  const [goal, setGoal] = useState("");
  const [startTime, setStartTime] = useState([]);


  return (
    <Container>
      <SectionTitle>電車</SectionTitle>
      <List>
        <Item>
          <TrainNavitimeComponent
            start={{ value: start, set: setStart }}
            goal={{ value: goal, set: setGoal }}
            startTime={{ value:startTime,set:setStartTime}}
          />

        </Item>

        
            <Item>
            
            <a href="http://localhost:5173">戻る</a>
          </Item>
      </List>
    </Container>
  );
}