import StartHome from "../../start/StartHome";
import TransitComponent from "./TransitComponent";
import GoalHome from "../../goal/GoalHome";
import {Container,ItemCard} from "../../../Styles/address"


export default function NavitimeComponent({ start, goal }:any) {

  const visibleTransit = () => {
    if (start.value && goal.value) {
      return (
        <TransitComponent
          startAddress={start.value}
          goalAddress={goal.value}
        />
      )
    } else {
      return <div>上から移動を選んでください。</div>
    }
  }

  return (
    <Container>
      <ItemCard selected={false}>
        {start.value && !goal.value && (
          <div>スタート地点：{start.value.name}</div>
        )}

        {!start.value && (
          <StartHome
        
            setSelectedStartAddress={start.set}
          />
        )}

        {goal.value && !start.value && (
          <div>ゴール地点：{goal.value.name}</div>
        )}

        {!goal.value && (
          <GoalHome
           
            setSelectedGoalAddress={goal.set}
          />
        )}

        {visibleTransit()}
      </ItemCard>
    </Container>
  )
}