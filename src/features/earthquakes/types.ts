export type Earthquake = {
  id: string
  magnitude: number
  place: string
  depthKm: number | null
  latitude: number | null
  longitude: number | null
  occurredAt: string
}

export type EarthquakeRealtimeResponse = {
  earthquakes: Earthquake[]
  stale?: boolean
}