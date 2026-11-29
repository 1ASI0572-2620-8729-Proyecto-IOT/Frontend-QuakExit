import { useQuery } from '@tanstack/react-query'

import { getRealtimeEarthquakes } from '../api/earthquakesApi'

export function useRealtimeEarthquakes(minMagnitude: number, region: string) {
  return useQuery({
    queryKey: ['earthquakes', 'usgs-recent', minMagnitude, region],
    queryFn: () => getRealtimeEarthquakes(minMagnitude, region),
    refetchInterval: 60_000,
    staleTime: 60_000,
  })
}