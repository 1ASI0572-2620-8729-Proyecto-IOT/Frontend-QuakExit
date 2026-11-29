import { beforeEach, describe, expect, it, vi } from 'vitest'

import http from '../../../services/http'
import { bulkRegisterDevicesCsv, getBuildingDashboard, getBuildingDashboardOverview, listScheduledDrills, scheduleDrill } from './buildingApi'

vi.mock('../../../services/http', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}))

vi.mock('../../../config/env', () => ({
  env: { useMocks: false },
}))

const getMock = vi.mocked(http.get)
const postMock = vi.mocked(http.post)

describe('B2B and drill endpoint integration', () => {
  beforeEach(() => {
    getMock.mockReset()
    postMock.mockReset()
  })

  it('loads the selected building dashboard with tower and floor filters', async () => {
    getMock.mockResolvedValueOnce({ data: { totalDevices: 3 } } as never)

    await getBuildingDashboard(17, 'North Tower', '502')

    expect(getMock).toHaveBeenCalledWith('/api/v1/b2b/buildings/17/dashboard', {
      params: { tower: 'North Tower', floor: '502' },
    })
  })

  it('loads aggregate building metrics for the dashboard overview', async () => {
    const overview = {
      totalDevices: 8,
      onlineDevices: 5,
      offlineDevices: 2,
      alertDevices: 1,
      floors: {},
      towers: {},
    }
    getMock.mockResolvedValueOnce({ data: overview } as never)

    await expect(getBuildingDashboardOverview()).resolves.toEqual(overview)
    expect(getMock).toHaveBeenCalledWith('/api/v1/b2b/dashboard/overview')
  })

  it('uploads CSV against the batch endpoint with the building ID as a query parameter', async () => {
    postMock.mockResolvedValueOnce({ data: { registeredCount: 2, skippedCount: 1, status: 'SUCCESS' } } as never)
    const file = new File(['deviceCode,macAddress,alias'], 'devices.csv', { type: 'text/csv' })

    const response = await bulkRegisterDevicesCsv(17, file)

    expect(postMock).toHaveBeenCalledWith(
      '/api/v1/b2b/devices/batch-csv',
      expect.any(FormData),
      { params: { buildingId: 17 } },
    )
    expect(response).toEqual({ registeredCount: 2, skippedCount: 1, status: 'SUCCESS' })
  })

  it('creates and lists scheduled drills for a building', async () => {
    const request = {
      buildingId: 17,
      scheduledAt: '2027-01-05T18:00:00Z',
      description: 'Quarterly drill',
    }
    const drill = { id: 8, ...request, status: 'PENDING' }
    postMock.mockResolvedValueOnce({ data: drill } as never)
    getMock.mockResolvedValueOnce({ data: [drill] } as never)

    await expect(scheduleDrill(request)).resolves.toEqual(drill)
    await expect(listScheduledDrills(17)).resolves.toEqual([drill])
    expect(postMock).toHaveBeenCalledWith('/api/v1/simulations/schedule', request)
    expect(getMock).toHaveBeenCalledWith('/api/v1/simulations/schedule', {
      params: { buildingId: 17 },
    })
  })
})
