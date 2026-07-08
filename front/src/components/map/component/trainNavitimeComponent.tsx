import StartHome from "../../start/StartHome";
import GoalHome from "../../goal/GoalHome";
import {Container,ItemCard} from "../../../Styles/address"
import TransitTrainComponent from "./transitTrainComponent";


export default function TrainNavitimeComponent({ start, goal,startTime }:any) {

  const visibleTransit = () => {
    if (start.value && goal.value) {
      return (
        <TransitTrainComponent
          startAddress={start.value}
          goalAddress={goal.value}
          startTime={startTime.value}
          setStartTime={startTime.set}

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