import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../../../i18n/I18nProvider'
import type { BuildingDashboard } from '../types'
import { BuildingHealthDashboard } from './BuildingHealthDashboard'

const dashboard: BuildingDashboard = {
  totalDevices: 10,
  onlineDevices: 8,
  offlineDevices: 1,
  alertDevices: 1,
  floors: {
    'Piso 1': { total: 6, online: 5, offline: 0, alert: 1 },
  },
  towers: {
    'Torre A': { total: 10, online: 8, offline: 1, alert: 1 },
  },
}

vi.mock('../hooks/useBuildingManagement', () => ({
  useBuildingDashboard: () => ({
    data: dashboard,
    isLoading: false,
    isError: false,
    error: null,
    refetch: vi.fn(),
    isFetching: false,
  }),
}))

describe('B2B building health dashboard', () => {
  it('shows summary metrics grouped by floor and tower', () => {
    render(
      <I18nProvider>
        <BuildingHealthDashboard />
      </I18nProvider>,
    )

    expect(screen.getByText('Dispositivos totales')).toBeInTheDocument()
    expect(screen.getByText('10', { selector: 'p' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Por piso' })).toBeInTheDocument()
    expect(screen.getByText('Piso 1')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Por torre' })).toBeInTheDocument()
    expect(screen.getByText('Torre A')).toBeInTheDocument()
    expect(screen.getByText('En línea: 5')).toBeInTheDocument()
    expect(screen.getByText('Desconectados: 1')).toBeInTheDocument()
    expect(screen.getAllByText('Alertas: 1')).toHaveLength(2)
  })
})
