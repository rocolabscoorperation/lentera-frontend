import circle from '@turf/circle'
import type { Feature, Polygon } from 'geojson'

export interface MapPoint {
  latitude: number
  longitude: number
}

/** The area around the home, as a GeoJSON polygon. */
export type HomeBuffer = Feature<Polygon>

/** Radius of the circle drawn around the home on the profile map, in kilometres. */
export const DEFAULT_RADIUS_KM = 3

/** Everything within `km` of the home in a straight line. GeoJSON writes longitude first. */
export function homeBuffer(home: MapPoint, km: number): HomeBuffer {
  return circle([home.longitude, home.latitude], km, { steps: 64, units: 'kilometers' })
}
