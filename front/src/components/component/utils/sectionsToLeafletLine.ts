export function sectionsToLeafletLine(sections: any[]) {
  const line: [number, number][] = [];

  sections.forEach((sec) => {
    if (sec.type === "point" && sec.coord) {
      line.push([sec.coord.lat, sec.coord.lon]);
    }
  });

  return line;
}