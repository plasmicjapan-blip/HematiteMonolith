export default function DistanceSpouseToHome({ distance }:any) {
  if (!distance?.items) return null;

  return (
    <div>
      「配偶者の住居から異動後住居までの距離」:
      {distance.items[0].distance / 1000}km
    </div>
  );
}