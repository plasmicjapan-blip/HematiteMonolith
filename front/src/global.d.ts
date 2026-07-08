declare global {
  interface Window {
    mapscript?: {
      Map: any;
      value: {
        LatLng: new (lat: number, lon: number) => any;
        Color: new (r: number, g: number, b: number, a: number) => any;
      };
      object: {
        Polyline: new (opts: any) => any;
        Polygon: new (opts: any) => any;
      };
    };

    NAVITIME_CID?: string;

    _map?: any;
  }
}

export {};
