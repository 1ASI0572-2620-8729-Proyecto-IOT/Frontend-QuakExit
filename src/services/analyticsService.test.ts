import { beforeEach, describe, expect, it, vi } from 'vitest'

import http from './http'
import { getResponseMetrics } from './analyticsService'

vi.mock('./http', () => ({
  default: { get: vi.fn() },
}))

const getMock = vi.mocked(http.get)

describe('response analytics API', () => {
  beforeEach(() => getMock.mockReset())

  it('requests response metrics for a building and date range', async () => {
    const metrics = { avgResponseMs: 1280, p95ResponseMs: 1950, complianceRateUnder5s: 100 }
    getMock.mockResolvedValueOnce({ data: metrics } as never)

    await expect(getResponseMetrics({
      buildingId: 7,
      from: '2026-10-01T00:00:00Z',
      to: '2026-10-31T23:59:59Z',
    })).resolves.toEqual(metrics)
    expect(getMock).toHaveBeenCalledWith('/api/v1/analytics/response-metrics', {
      params: {
        buildingId: 7,
        userId: undefined,
        from: '2026-10-01T00:00:00Z',
        to: '2026-10-31T23:59:59Z',
      },
    })
  })
})
