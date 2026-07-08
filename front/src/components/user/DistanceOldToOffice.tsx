export default function DistanceOldToOffice({ oldDistance }:any) {
  if (!oldDistance?.items) return null;

  return (
    <div>
      「異動前住居から勤務公署までの距離」:
      {oldDistance.items[0].distance / 1000}km
    </div>
  );
}