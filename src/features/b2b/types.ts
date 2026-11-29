export type BuildingUnit = {
  id: string
  unit: string
  resident: string
  status: 'SAFE' | 'ALERT' | 'OFFLINE'
  devices: number
}

export type DeviceHealthMetrics = {
  total: number
  online: number
  offline: number
  alert: number
}

export type BuildingDashboard = {
  totalDevices: number
  onlineDevices: number
  offlineDevices: number
  alertDevices: number
  departmentCount?: number
  onlinePercentage?: number
  activeAlerts?: number
  floors: Record<string, DeviceHealthMetrics>
  towers: Record<string, DeviceHealthMetrics>
}

export type BuildingDashboardOverview = Pick<
  BuildingDashboard,
  'totalDevices' | 'onlineDevices' | 'offlineDevices' | 'alertDevices' | 'floors' | 'towers'
>

export type BuildingOption = {
  id: number
  name: string
}

export type ScheduledDrill = {
  id: number
  buildingId: number
  scheduledAt: string
  status: string
  description?: string | null
}

export type BulkRow = {
  id: string
  line: number
  deviceCode: string
  macAddress: string
  alias: string
  error?: string
}