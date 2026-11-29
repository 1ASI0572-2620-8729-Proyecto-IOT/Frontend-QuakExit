import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/I18nProvider'
import { deviceService } from '../services/deviceService'
import { ApiError } from '../types/api-error'
import { DevicesPage } from './DevicesPage'

vi.mock('../services/deviceService', () => ({
  deviceService: {
    list: vi.fn(),
    bind: vi.fn(),
  },
}))

vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}))

describe('DevicesPage registration feedback', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(deviceService.list).mockResolvedValue([])
  })

  const renderPage = () =>
    render(
      <I18nProvider>
        <MemoryRouter>
          <DevicesPage />
        </MemoryRouter>
      </I18nProvider>,
    )

  const fillDeviceForm = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.click(screen.getByRole('button', { name: 'Vincular dispositivo' }))
    await user.type(
      screen.getByPlaceholderText('Alias, por ejemplo Puerta principal'),
      'Puerta lateral',
    )
    await user.type(screen.getByPlaceholderText('QX-001'), 'QX-101')
    await user.type(screen.getByPlaceholderText('AA:BB:CC:DD:EE:FF'), 'AA:BB:CC:DD:EE:FF')
  }

  it('shows a success toast when a device is registered', async () => {
    const user = userEvent.setup()
    vi.mocked(deviceService.bind).mockResolvedValue({
      id: '12',
      deviceCode: 'QX-101',
      macAddress: 'AA:BB:CC:DD:EE:FF',
      alias: 'Puerta lateral',
      status: 'ONLINE',
      lockStatus: 'LOCKED',
      lightStatus: 'OFF',
      battery: 100,
      lastSeen: new Date().toISOString(),
      powerMode: 'NORMAL',
      connected: true,
    })

    renderPage()
    await fillDeviceForm(user)
    await user.click(screen.getByRole('button', { name: 'Registrar dispositivo' }))

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        'Dispositivo «Puerta lateral» agregado correctamente.',
      )
    })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows the API error in a toast and keeps the form open', async () => {
    const user = userEvent.setup()
    vi.mocked(deviceService.bind).mockRejectedValue(
      new ApiError({ status: 409, message: 'El dispositivo ya está vinculado.' }),
    )

    renderPage()
    await fillDeviceForm(user)
    await user.click(screen.getByRole('button', { name: 'Registrar dispositivo' }))

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('El dispositivo ya está vinculado.')
    })
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('QX-001')).toHaveValue('QX-101')
  })
})
