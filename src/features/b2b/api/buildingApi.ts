import http from '../../../services/http'
import { env } from '../../../config/env'

import type { BuildingDashboard, BuildingDashboardOverview, BuildingOption, BuildingUnit, ScheduledDrill } from '../types'
import type { DeviceBindingRequest } from '../../../types/device'

const mockUnits: BuildingUnit[] = [
  { id: 'unit-101', unit: '101', resident: 'María Torres', status: 'SAFE', devices: 4 },
  { id: 'unit-102', unit: '102', resident: 'Luis Rojas', status: 'ALERT', devices: 4 },
  { id: 'unit-201', unit: '201', resident: 'Ana Pérez', status: 'OFFLINE', devices: 2 },
  { id: 'unit-202', unit: '202', resident: 'Diego León', status: 'SAFE', devices: 5 },
]

export async function getBuildingUnits() {
  if (env.useMocks) return mockUnits
  // API: GET /b2b/units
  const { data } = await http.get<BuildingUnit[]>('/api/v1/b2b/units')
  return data
}

export async function getBuildings(): Promise<BuildingOption[]> {
  if (env.useMocks) return [{ id: 1, name: 'Edificio Central' }]
  const { data } = await http.get<BuildingOption[]>('/api/v1/b2b/buildings')
  return data
}

const mockDashboard: BuildingDashboard = {
  departmentCount: 4,
  totalDevices: 15,
  onlineDevices: 10,
  offlineDevices: 3,
  alertDevices: 2,
  onlinePercentage: 66.67,
  activeAlerts: 2,
  floors: {
    '101': { total: 8, online: 6, offline: 1, alert: 1 },
    '201': { total: 7, online: 4, offline: 2, alert: 1 },
  },
  towers: {
    'Edificio Central': { total: 15, online: 10, offline: 3, alert: 2 },
  },
}

export async function getBuildingDashboardOverview(): Promise<BuildingDashboardOverview> {
  if (env.useMocks) {
    return {
      totalDevices: mockDashboard.totalDevices,
      onlineDevices: mockDashboard.onlineDevices,
      offlineDevices: mockDashboard.offlineDevices,
      alertDevices: mockDashboard.alertDevices,
      floors: mockDashboard.floors,
      towers: mockDashboard.towers,
    }
  }
  const { data } = await http.get<BuildingDashboardOverview>('/api/v1/b2b/dashboard/overview')
  return data
}

export async function getBuildingDashboard(buildingId: number, tower?: string, floor?: string) {
  if (env.useMocks) {
    const floors = floor ? Object.fromEntries(Object.entries(mockDashboard.floors).filter(([name]) => name === floor)) : mockDashboard.floors
    const towers = tower ? Object.fromEntries(Object.entries(mockDashboard.towers).filter(([name]) => name === tower)) : mockDashboard.towers
    return { ...mockDashboard, floors, towers }
  }
  const { data } = await http.get<BuildingDashboard>(`/api/v1/b2b/buildings/${buildingId}/dashboard`, {
    params: { tower: tower || undefined, floor: floor || undefined },
  })
  return data
}

export type BulkRegisterRequest = {
  buildingId: number
  devices: DeviceBindingRequest[]
}

type BulkRegisterResponse = {
  registered?: number
  registeredCount?: number
  skippedCount?: number
  status?: string
  devicesAffected?: number
  message?: string
}

export async function bulkRegisterDevices(request: BulkRegisterRequest) {
  if (env.useMocks) return { registered: request.devices.length }
  const { data } = await http.post<BulkRegisterResponse>('/api/v1/b2b/devices/bulk-register', request)
  return data
}

export async function bulkRegisterDevicesCsv(buildingId: number, file: File) {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await http.post<BulkRegisterResponse>('/api/v1/b2b/devices/batch-csv', formData, {
    params: { buildingId },
  })
  return data
}

export async function listScheduledDrills(buildingId: number) {
  if (env.useMocks) return [] as ScheduledDrill[]
  const { data } = await http.get<ScheduledDrill[]>('/api/v1/simulations/schedule', {
    params: { buildingId },
  })
  return data
}

export async function scheduleDrill(request: {
  buildingId: number
  scheduledAt: string
  description?: string
}) {
  if (env.useMocks) {
    return {
      id: Date.now(),
      ...request,
      status: 'PENDING',
    } satisfies ScheduledDrill
  }
  const { data } = await http.post<ScheduledDrill>('/api/v1/simulations/schedule', request)
  return data
}

export async function triggerAllAlarms(buildingId: number) {
  if (env.useMocks) return { activated: true, devicesAffected: 0, scope: `building-${buildingId}` }
  // API: POST /b2b/alarms/trigger-all
  const { data } = await http.post<{ activated: boolean; devicesAffected: number; scope: string }>(`/api/v1/b2b/alarms/trigger-all?buildingId=${buildingId}`)
  return data
}