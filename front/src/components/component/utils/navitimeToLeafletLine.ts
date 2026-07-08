export function navitimeToLeafletLine(routeJson: any): [number, number][] {
  const line: [number, number][] = [];

  if (!routeJson.features) return line;

  routeJson.features.forEach((feature: any) => {
    if (
      feature.geometry &&
      feature.geometry.type === "LineString" &&
      Array.isArray(feature.geometry.coordinates)
    ) {
      feature.geometry.coordinates.forEach((coord: number[]) => {
        const [lon, lat] = coord;
        line.push([lat, lon]); // Leaflet は [lat, lon]
      });
    }
  });

  return line;
}