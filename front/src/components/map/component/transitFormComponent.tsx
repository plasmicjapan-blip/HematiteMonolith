export default function TransitFormComponent({ startAddress, goalAddress}:any) {

  return (
    <div style={{ marginBottom: "20px" }}>
      <div>
        <label>出発地: </label>
        <span>{startAddress.name}</span>
      </div>

      <div>
        <label>到着地: </label>
        <span>{goalAddress.name}</span>
      </div>

    </div>
  );
}