import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../../../i18n/I18nProvider'
import { EarthquakeDashboard } from './EarthquakeDashboard'

const { realtimeEarthquakesMock } = vi.hoisted(() => ({
  realtimeEarthquakesMock: vi.fn(),
}))

vi.mock('../hooks/useRealtimeEarthquakes', () => ({
  useRealtimeEarthquakes: realtimeEarthquakesMock,
}))

describe('EarthquakeDashboard empty results', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.localStorage.setItem('quakexit-locale', 'es')
    realtimeEarthquakesMock.mockReturnValue({
      data: { earthquakes: [] },
      isLoading: false,
      isError: false,
      refetch: vi.fn(),
      isFetching: false,
    })
  })

  it('keeps filters visible and usable when there are no earthquakes', async () => {
    const user = userEvent.setup()
    render(
      <I18nProvider>
        <EarthquakeDashboard />
      </I18nProvider>,
    )

    expect(screen.getByRole('heading', { name: 'Sin sismos recientes' })).toBeInTheDocument()
    const magnitude = screen.getByRole('spinbutton', { name: 'Magnitud mínima' })
    const region = screen.getByRole('textbox', { name: 'Región' })
    expect(magnitude).toBeInTheDocument()
    expect(region).toBeInTheDocument()

    await user.clear(magnitude)
    await user.type(magnitude, '6.5')
    await user.type(region, 'Chile')
    await user.click(screen.getByRole('button', { name: 'Aplicar' }))

    expect(realtimeEarthquakesMock).toHaveBeenLastCalledWith(6.5, 'Chile')
    expect(screen.getByRole('heading', { name: 'Sin sismos recientes' })).toBeInTheDocument()
    expect(magnitude).toBeInTheDocument()
  })
})
