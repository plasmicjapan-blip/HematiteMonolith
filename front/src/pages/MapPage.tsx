import { useState } from "react";

function MapPage() {
  const [lat, setLat] = useState(35.681236);
  const [lon, setLon] = useState(139.767125);
  const [zoom, setZoom] = useState(15);
  const [width, setWidth] = useState(600);
  const [height, setHeight] = useState(400);

  const url = `https://trial.api-service.navitime.biz/m2302330/v1/map_image
    ?center=${lat},${lon}
    &zoom=${zoom}
    &width=${width}
    &height=${height}
    &host=localhost
    &request_code=RequestTest0001
    &signature=82a186fd5cc8ff7c8cee822ef9a05161c9422a054de11c5b93a34a2f6eb15dd5`
    .replace(/\s+/g, "");

  return (
    <div>
      <h2>地図パラメータ</h2>

      <div>
        <label>緯度: </label>
        <input
          type="number"
          value={lat}
          onChange={(e) => setLat(Number(e.target.value))}
        />
      </div>

      <div>
        <label>経度: </label>
        <input
          type="number"
          value={lon}
          onChange={(e) => setLon(Number(e.target.value))}
        />
      </div>

      <div>
        <label>ズーム: </label>
        <input
          type="number"
          min="6"
          max="19"
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
        />
      </div>

      <div>
        <label>幅(px): </label>
        <input
          type="number"
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
        />
      </div>

      <div>
        <label>高さ(px): </label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
        />
      </div>

      <h3>プレビュー</h3>
      <img src={url} alt="NAVITIME Static Map" />
    </div>
  );
}

export default MapPage;
