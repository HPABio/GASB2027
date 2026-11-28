/**
 * Build-time geography: Germany's outline (Natural Earth via world-atlas, public domain)
 * projected to SVG, plus a projector for lat/lng points. Runs only at build time.
 */
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-50m.json";

export type MapFrame = {
  width: number;
  height: number;
  germany: string;
  neighbours: string;
  project: (lng: number, lat: number) => [number, number];
};

const NEIGHBOURS = new Set(["040", "056", "203", "208", "250", "442", "528", "616", "756"]);

export function germanyMap(width = 600, height = 800, pad = 12): MapFrame {
  const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
  const countries = feature(topo, topo.objects.countries) as unknown as GeoJSON.FeatureCollection;
  const de = countries.features.find((f) => String(f.id) === "276")!;
  const projection = geoMercator().fitExtent(
    [
      [pad, pad],
      [width - pad, height - pad],
    ],
    de,
  );
  const path = geoPath(projection);
  const neighbours = countries.features
    .filter((f) => NEIGHBOURS.has(String(f.id)))
    .map((f) => path(f) ?? "")
    .join("");
  return {
    width,
    height,
    germany: path(de) ?? "",
    neighbours,
    project: (lng, lat) => projection([lng, lat]) as [number, number],
  };
}

/** Group points by city and return one marker per city with a count. */
export function cityMarkers<T extends { city: string; lat: number; lng: number }>(items: T[], frame: MapFrame) {
  const by = new Map<string, { city: string; x: number; y: number; count: number; items: T[] }>();
  for (const it of items) {
    const m = by.get(it.city);
    if (m) {
      m.count++;
      m.items.push(it);
    } else {
      const [x, y] = frame.project(it.lng, it.lat);
      by.set(it.city, { city: it.city, x, y, count: 1, items: [it] });
    }
  }
  return [...by.values()].sort((a, b) => b.count - a.count);
}
