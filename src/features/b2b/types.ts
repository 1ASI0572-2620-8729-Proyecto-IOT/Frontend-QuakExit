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
  floors: Record<string, DeviceHealthMetrics>
  towers: Record<string, DeviceHealthMetrics>
}

export type BulkRow = {
  id: string
  line: number
  deviceCode: string
  macAddress: string
  alias: string
  error?: string
}