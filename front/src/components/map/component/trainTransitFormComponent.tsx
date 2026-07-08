export default function TrainTransitFormComponent({
  startAddress, goalAddress, onSearch, startTime,setStartTime}:any) {

  const handleSubmit = () => {
    onSearch(startTime);
  };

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

      <div>
        <label>出発時刻: </label>
        <input
          type="datetime-local"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value + ":00")}
        />
      </div>

      <button onClick={handleSubmit}>検索する</button>
    </div>
  );
}