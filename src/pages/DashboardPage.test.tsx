import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/I18nProvider'
import { getPropertyLayout } from '../features/property/api/propertyApi'
import { deviceService } from '../services/deviceService'
import { useAuthStore } from '../store/authStore'
import type { DeviceRecord } from '../types/device'
import { DashboardPage } from './DashboardPage'

vi.mock('../services/deviceService', () => ({
  deviceService: { list: vi.fn() },
}))

vi.mock('../features/property/api/propertyApi', () => ({
  getPropertyLayout: vi.fn(),
  savePropertyLayout: vi.fn(),
  triggerSimulation: vi.fn(),
}))

vi.mock('../features/earthquakes/components/EarthquakeDashboard', () => ({
  EarthquakeDashboard: () => null,
}))

vi.mock('../features/devices/components/ResidentSafetyPanel', () => ({
  ResidentSafetyPanel: () => null,
}))

vi.mock('../features/analytics/components/AnalyticsDashboard', () => ({
  AnalyticsDashboard: () => null,
}))

const devices: DeviceRecord[] = [
  {
    id: '1',
    deviceCode: 'QX-001',
    alias: 'Puerta',
    status: 'ONLINE',
    lockStatus: 'LOCKED',
    lightStatus: 'ON',
    battery: 74,
    lastSeen: new Date(Date.now() - 20_000).toISOString(),
    powerMode: 'NORMAL',
    connected: true,
  },
  {
    id: '2',
    deviceCode: 'QX-002',
    alias: 'Sala',
    status: 'OFFLINE',
    lockStatus: 'UNLOCKED',
    lightStatus: 'OFF',
    battery: 42,
    lastSeen: new Date(Date.now() - 60_000).toISOString(),
    powerMode: 'NORMAL',
    connected: false,
  },
  {
    id: '3',
    deviceCode: 'QX-003',
    alias: 'Sensor',
    status: 'ALERT',
    lockStatus: 'UNKNOWN',
    lightStatus: 'UNKNOWN',
    battery: 85,
    lastSeen: new Date(Date.now() - 120_000).toISOString(),
    powerMode: 'NORMAL',
    connected: true,
  },
]

describe('DashboardPage live device metrics', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.localStorage.setItem('quakexit-locale', 'es')
    useAuthStore.setState({
      user: { id: 'resident-1', email: 'resident@example.com', fullName: 'Resident', role: 'HOMEOWNER' },
    })
    vi.mocked(deviceService.list).mockResolvedValue(devices)
    vi.mocked(getPropertyLayout).mockResolvedValue({
      levels: [{
        id: 'level-1',
        floor: 1,
        name: 'Piso 1',
        cards: [
          { id: 'door-1', name: 'Puerta', type: 'DOOR', state: 'ONLINE', deviceIds: [] },
          { id: 'room-1', name: 'Sala', type: 'SPACE', state: 'ONLINE', deviceIds: [] },
        ],
      }],
    })
  })

  it('uses device and property endpoints instead of sample KPI values', async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    render(
      <QueryClientProvider client={queryClient}>
        <I18nProvider>
          <DashboardPage />
        </I18nProvider>
      </QueryClientProvider>,
    )

    expect(await screen.findAllByText('1/3')).toHaveLength(2)
    expect(screen.getAllByText('42%')).toHaveLength(2)
    expect(screen.getByText('Dispositivos en alerta').parentElement).toHaveTextContent('1')
    expect(screen.getByText('1 luces activas')).toBeInTheDocument()
    expect(screen.getByText('2 zonas monitoreadas')).toBeInTheDocument()
    expect(screen.getByText('Layout configurado')).toBeInTheDocument()
    expect(screen.queryByText('4/5')).not.toBeInTheDocument()
  })
})
