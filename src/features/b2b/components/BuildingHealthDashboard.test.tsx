import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../../../i18n/I18nProvider'
import type { BuildingDashboard } from '../types'
import { BuildingHealthDashboard } from './BuildingHealthDashboard'

const dashboard: BuildingDashboard = {
  totalDevices: 10,
  onlineDevices: 8,
  offlineDevices: 1,
  alertDevices: 1,
  departmentCount: 1,
  onlinePercentage: 80,
  activeAlerts: 1,
  floors: {
    'Piso 1': { total: 6, online: 5, offline: 0, alert: 1 },
  },
  towers: {
    'Torre A': { total: 10, online: 8, offline: 1, alert: 1 },
  },
}

const { useBuildingDashboardMock } = vi.hoisted(() => ({
  useBuildingDashboardMock: vi.fn(),
}))

vi.mock('../hooks/useBuildingManagement', () => ({
  useBuildingDashboard: useBuildingDashboardMock,
}))

describe('B2B building health dashboard', () => {
  beforeEach(() => {
    useBuildingDashboardMock.mockReset()
    useBuildingDashboardMock.mockReturnValue({
      data: dashboard,
      isLoading: false,
      isError: false,
      error: null,
      refetch: vi.fn(),
      isFetching: false,
    })
  })

  it('shows summary metrics grouped by floor and tower', () => {
    render(
      <I18nProvider>
        <BuildingHealthDashboard buildingId={1} />
      </I18nProvider>,
    )

    expect(screen.getByText('Dispositivos totales')).toBeInTheDocument()
    expect(screen.getByText('10', { selector: 'p' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Por piso' })).toBeInTheDocument()
    expect(screen.getAllByText('Piso 1')).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Por torre' })).toBeInTheDocument()
    expect(screen.getAllByText('Torre A')).toHaveLength(2)
    expect(screen.getByText('En línea: 5')).toBeInTheDocument()
    expect(screen.getByText('Desconectados: 1')).toBeInTheDocument()
    expect(screen.getAllByText('Alertas: 1')).toHaveLength(2)
    expect(screen.getByText('Dispositivos en línea')).toBeInTheDocument()
  })

  it('passes selected tower and floor filters to its dashboard query', async () => {
    const user = userEvent.setup()

    render(
      <I18nProvider>
        <BuildingHealthDashboard buildingId={1} />
      </I18nProvider>,
    )
    await user.selectOptions(screen.getByRole('combobox', { name: 'Torre' }), 'Torre A')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Piso o departamento' }), 'Piso 1')

    await waitFor(() => {
      expect(useBuildingDashboardMock).toHaveBeenLastCalledWith(1, 'Torre A', 'Piso 1')
    })
  })
})
