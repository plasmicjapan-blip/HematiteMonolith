type CommuteOption = {
  value: string;
  label: string;
};

export default function CommuteSelector({
  commuteOptions,
  setHowToGet,
}: {
  commuteOptions: CommuteOption[];
  setHowToGet: (v: string) => void;
}) {
  return (
    <div style={{ marginTop: "20px" }}>
      <label>通勤方法：</label>
      <select
        onChange={(e) => setHowToGet(e.target.value)}
        style={{ marginLeft: "10px", padding: "5px" }}
      >
        <option value="">選択してください</option>

        {commuteOptions.map((opt: CommuteOption) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
