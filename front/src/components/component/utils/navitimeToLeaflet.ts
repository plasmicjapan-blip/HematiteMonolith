export function navitimeToLeafletLine(featureCollection: any) {
  const line: [number, number][] = [];

  featureCollection.features.forEach((feature: any) => {
    if (feature.geometry.type !== "LineString") return;

    feature.geometry.coordinates.forEach(([lon, lat]: number[]) => {
      line.push([lat, lon]); // ← Leaflet 用に lat, lon に変換
    });
  });

  return line;
}
