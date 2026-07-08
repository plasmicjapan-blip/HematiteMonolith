import Address from "../component/Address";
import TransportNode from "../component/TransportNode";

type StartProps = {
  setSelectedGoalAddress: (item: any) => void;
}
export default function GoalHome({setSelectedGoalAddress }:StartProps) {

  const handleSelect = (item:any) => {
    setSelectedGoalAddress(item)
  }

  return (
      <>
        <div>
          <p>到着地を選んでください。</p>
          <Address onSelect={handleSelect}/>
          <TransportNode onSelect={handleSelect}/>
        </div>
      </>
  );
}