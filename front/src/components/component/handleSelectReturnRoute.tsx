type RouteItem = {
  summary: any;
  sections: any[];
};

type SelectReturnRouteProps = {
  index: number;
  startTime: string | number;
  startAddress: string | number;
  goalAddress: string | number;
  item: RouteItem;
};

export default function SelectReturnRouteButton({
  index,
  startTime,
  startAddress,
  goalAddress,
  item,
}: SelectReturnRouteProps) {
  const handleSelectReturnRoute = async () => {
    const me = JSON.parse(localStorage.getItem("me") || "{}");

    const payload = {
      userId: me._id,
      index,
      startTime,
      startAddress,
      goalAddress,
      summary: item.summary,
      sections: item.sections,
    };

    try {
      const res = await fetch("http://localhost:5050/api/add/selectedReturnRoute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("保存に失敗しました");
      }

      alert("経路を保存しました！");
    } catch (err) {
      console.error(err);
      alert("保存に失敗しました");
    }
  };

  return (
    <div>
      <button onClick={handleSelectReturnRoute}>
        このルートを復路として保存する
      </button>
    </div>
  );
}