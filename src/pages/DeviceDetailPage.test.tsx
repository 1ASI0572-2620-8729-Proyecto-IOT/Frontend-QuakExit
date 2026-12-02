import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes, MemoryRouter } from 'react-router-dom'
import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/I18nProvider'
import { deviceService } from '../services/deviceService'
import { DeviceDetailPage } from './DeviceDetailPage'

vi.mock('../services/deviceService', () => ({
  deviceService: {
    getStatus: vi.fn(),
    unlockPrivate: vi.fn(),
    setPowerMode: vi.fn(),
    requestEmergencyTest: vi.fn(),
  },
}))

vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}))

describe('DeviceDetailPage emergency test', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(deviceService.getStatus).mockResolvedValue({
      id: '12',
      deviceCode: 'QX-101',
      alias: 'Puerta principal',
      status: 'ONLINE',
      lockStatus: 'LOCKED',
      lightStatus: 'OFF',
      battery: 95,
      lastSeen: '2026-10-08T19:00:00Z',
      powerMode: 'NORMAL',
      connected: true,
    })
  })

  it('requires confirmation before sending the emergency test command', async () => {
    const user = userEvent.setup()
    vi.mocked(deviceService.requestEmergencyTest).mockResolvedValue({
      commandId: 27,
      type: 'EMERGENCY_TEST',
      status: 'PENDING',
      durationSeconds: 5,
      expiresAt: new Date(Date.now() + 30_000).toISOString(),
    })

    render(
      <I18nProvider>
        <MemoryRouter initialEntries={['/devices/12']}>
          <Routes>
            <Route path="/devices/:id" element={<DeviceDetailPage />} />
          </Routes>
        </MemoryRouter>
      </I18nProvider>,
    )

    await user.click(await screen.findByRole('button', { name: 'Probar alarma física' }))
    expect(screen.getByRole('dialog')).toHaveTextContent(
      'Al confirmar, se enviará una orden al dispositivo y su alarma física sonará durante 5 segundos.',
    )
    expect(deviceService.requestEmergencyTest).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(deviceService.requestEmergencyTest).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Probar alarma física' }))
    await user.click(screen.getByRole('button', { name: 'Enviar prueba' }))

    await waitFor(() => {
      expect(deviceService.requestEmergencyTest).toHaveBeenCalledWith('12')
      expect(toast.success).toHaveBeenCalledWith(
        'Solicitud enviada. El dispositivo activará su alarma durante 5 segundos al recibirla.',
      )
    })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Prueba solicitada' })).toBeDisabled()
  })
})
