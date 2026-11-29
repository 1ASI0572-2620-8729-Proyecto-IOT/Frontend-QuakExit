import { beforeEach, describe, expect, it, vi } from 'vitest'

import http from '../../../services/http'
import { getRealtimeEarthquakes } from './earthquakesApi'

vi.mock('../../../services/http', () => ({
  default: { get: vi.fn() },
}))

vi.mock('../../../config/env', () => ({
  env: { useMocks: false },
}))

const getMock = vi.mocked(http.get)

describe('USGS earthquake API', () => {
  beforeEach(() => getMock.mockReset())

  it('uses the external USGS endpoint and normalizes its event identifiers', async () => {
    getMock.mockResolvedValueOnce({
      data: {
        fetchedAt: '2026-11-28T12:00:00Z',
        earthquakes: [{
          eventId: 'usgs-event-1',
          occurredAt: '2026-11-28T11:00:00Z',
          magnitude: 4.7,
          place: 'Peru',
          depthKm: 30,
          latitude: -12,
          longitude: -77,
        }],
      },
    } as never)

    await expect(getRealtimeEarthquakes(4, 'Peru')).resolves.toEqual({
      earthquakes: [{
        id: 'usgs-event-1',
        occurredAt: '2026-11-28T11:00:00Z',
        magnitude: 4.7,
        place: 'Peru',
        depthKm: 30,
        latitude: -12,
        longitude: -77,
      }],
    })
    expect(getMock).toHaveBeenCalledWith('/api/v1/external/usgs/recent-quakes', {
      params: { minMagnitude: 4, region: 'Peru' },
    })
  })
})
