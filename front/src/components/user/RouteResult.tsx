type RouteSummary = {
  summary: {
    move: {
      distance: number;
    };
  };
};

type RouteResultProps = {
  route: {
    items: RouteSummary[];
  };
};

export default function RouteResult({ route }: RouteResultProps) {
  if (!route?.items) return null;

  return (
    <div>
      距離: {route.items[0].summary.move.distance / 1000}km
    </div>
  );
}
