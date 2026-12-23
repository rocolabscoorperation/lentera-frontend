import booleanPointInPolygon from '@turf/boolean-point-in-polygon'
import circle from '@turf/circle'
import { point } from '@turf/helpers'
import type { Feature, Polygon } from 'geojson'

export interface MapPoint {
  latitude: number
  longitude: number
}

/** The area around the home, as a GeoJSON polygon. */
export type HomeBuffer = Feature<Polygon>

/** Radius choices for the area around the home, in kilometres. */
export const RADIUS_OPTIONS_KM = [1, 2, 3, 5, 10]
export const DEFAULT_RADIUS_KM = 3

/** Everything within `km` of the home in a straight line. GeoJSON writes longitude first. */
export function homeBuffer(home: MapPoint, km: number): HomeBuffer {
  return circle([home.longitude, home.latitude], km, { steps: 64, units: 'kilometers' })
}

export function isInside(at: MapPoint, buffer: HomeBuffer): boolean {
  return booleanPointInPolygon(point([at.longitude, at.latitude]), buffer)
}
