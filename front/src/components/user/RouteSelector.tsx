type CoordObj = {
  items: {
    coord: {
      lat: number;
      lon: number;
    };
  }[];
};

export default function RouteSelector({
  setStart,
  setGoal,
  myLatLon,
  spouseLatLon,
  myOldLatLon,
  myOfficeLatLon
}: {
  setStart: (v: string) => void;
  setGoal: (v: string) => void;
  myLatLon: CoordObj;
  spouseLatLon: CoordObj;
  myOldLatLon: CoordObj;
  myOfficeLatLon: CoordObj;
}) {

  const getCoord = (obj: CoordObj) =>
    `${obj.items[0].coord.lat},${obj.items[0].coord.lon}`;

  return (
    <div>
      <div>区間</div>

      <div style={{ marginTop: "20px" }}>
        <label>出発地点（start）：</label>
        <select
          onChange={(e) => {
            const v = e.target.value;
            if (v === "my") setStart(getCoord(myLatLon));
            if (v === "spouse") setStart(getCoord(spouseLatLon));
            if (v === "old") setStart(getCoord(myOldLatLon));
            if (v === "office") setStart(getCoord(myOfficeLatLon));
          }}
        >
          <option value="">選択してください</option>
          <option value="my">自宅</option>
          <option value="spouse" selected>配偶者住所</option>
          <option value="old">異動前住所</option>
          <option value="office">勤務公署</option>
        </select>
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>到着地点（goal）：</label>
        <select
          onChange={(e) => {
            const v = e.target.value;
            if (v === "my") setGoal(getCoord(myLatLon));
            if (v === "spouse") setGoal(getCoord(spouseLatLon));
            if (v === "old") setGoal(getCoord(myOldLatLon));
            if (v === "office") setGoal(getCoord(myOfficeLatLon));
          }}
        >
          <option value="">選択してください</option>
          <option value="my" selected>自宅</option>
          <option value="spouse">配偶者住所</option>
          <option value="old">異動前住所</option>
          <option value="office">勤務公署</option>
        </select>
      </div>
    </div>
  );
}
