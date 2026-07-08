type MapProps = {
  lat: number;
  lon: number;
};

function MapPage({ lat, lon }: MapProps) {
  const zoom = 15;
  const width = 200;
  const height = 120;

  const url = `http://localhost:5050/api/map/mapimage
    ?lat=${lat}
    &lon=${lon}
    &zoom=${zoom}
    &width=${width}
    &height=${height}`
    .replace(/\s+/g, "");

  return (
    <div>
      <img src={url} alt="NAVITIME Static Map" />
    </div>
  );
}

export default MapPage;
