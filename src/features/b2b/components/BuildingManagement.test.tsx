import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../../../i18n/I18nProvider'
import { BuildingManagement } from './BuildingManagement'

vi.mock('../hooks/useBuildingManagement', () => ({
  useBuildingDashboard: () => ({
    data: {
      totalDevices: 0,
      onlineDevices: 0,
      offlineDevices: 0,
      alertDevices: 0,
      floors: {},
      towers: {},
    },
    isLoading: false,
    isError: false,
    error: null,
    refetch: vi.fn(),
    isFetching: false,
  }),
  useBuildings: () => ({ data: [{ id: 1, name: 'Edificio Central' }], isLoading: false, isError: false }),
  useBuildingUnits: () => ({ data: [], isLoading: false }),
  useScheduledDrills: () => ({ data: [], isLoading: false, isError: false }),
  useScheduleDrill: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useBulkRegisterDevices: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useBulkRegisterDevicesCsv: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useTriggerAllAlarms: () => ({ mutateAsync: vi.fn(), isPending: false }),
}))

vi.mock('../../analytics/components/AnalyticsDashboard', () => ({
  AnalyticsDashboard: () => null,
}))

describe('B2B bulk-upload user experience', () => {
  it('shows invalid CSV rows and prevents submission until they are fixed', async () => {
    const user = userEvent.setup()
    const file = new File(
      ['deviceCode,macAddress,alias\r\nQX-001,invalid-mac,Front door'],
      'devices.csv',
      { type: 'text/csv' },
    )
    Object.defineProperty(file, 'text', {
      value: () => Promise.resolve('deviceCode,macAddress,alias\r\nQX-001,invalid-mac,Front door'),
    })

    render(
      <I18nProvider>
        <BuildingManagement />
      </I18nProvider>,
    )

    await user.upload(screen.getByLabelText('Seleccionar CSV o JSON'), file)

    expect(await screen.findByText('La dirección MAC no es válida.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Registrar dispositivos del archivo' })).toBeDisabled()
  })
})
