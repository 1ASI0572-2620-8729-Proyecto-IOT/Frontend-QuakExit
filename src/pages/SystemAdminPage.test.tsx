import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/I18nProvider'
import { deviceService } from '../services/deviceService'
import { adminService } from '../services/adminService'
import type { DeviceRecord } from '../types/device'
import { SystemAdminPage } from './SystemAdminPage'

vi.mock('../services/adminService', () => ({
  adminService: {
    listBuildings: vi.fn(),
    listUsers: vi.fn(),
    createBuilding: vi.fn(),
    createUnit: vi.fn(),
    getLayout: vi.fn(),
    saveLayout: vi.fn(),
  },
}))

vi.mock('../services/deviceService', () => ({
  deviceService: { list: vi.fn() },
}))

vi.mock('sonner', () => ({
  toast: { error: vi.fn(), success: vi.fn() },
}))

const device: DeviceRecord = {
  id: '42',
  deviceCode: 'QX-042',
  alias: 'Puerta principal',
  status: 'ONLINE',
  lockStatus: 'LOCKED',
  lightStatus: 'OFF',
  battery: 95,
  lastSeen: 'Ahora',
  powerMode: 'NORMAL',
  connected: true,
}

function renderPage() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <SystemAdminPage />
      </I18nProvider>
    </QueryClientProvider>,
  )
}

describe('SystemAdminPage layout builder', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.localStorage.setItem('quakexit-locale', 'es')
    vi.mocked(adminService.listBuildings).mockResolvedValue([])
    vi.mocked(adminService.listUsers).mockResolvedValue([])
    vi.mocked(deviceService.list).mockResolvedValue([device])
    vi.mocked(adminService.getLayout).mockResolvedValue(null)
    vi.mocked(adminService.saveLayout).mockResolvedValue({})
  })

  it('creates a layout from floor and room fields instead of a JSON editor', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(await screen.findByLabelText('Nombre del ambiente'), 'Sala')
    await user.click(screen.getByRole('checkbox', { name: 'Puerta principal (QX-042)' }))
    expect(document.querySelector('textarea')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Guardar layout' }))

    await waitFor(() => {
      expect(adminService.saveLayout).toHaveBeenCalledWith({
        levels: [{
          floor: 1,
          name: 'Piso 1',
          rooms: [{ name: 'Sala', type: 'SPACE', deviceIds: [42] }],
        }],
      })
    })
    expect(toast.success).toHaveBeenCalledWith('Layout guardado')
  })

  it('loads the existing layout for editing and preserves its IDs', async () => {
    const user = userEvent.setup()
    vi.mocked(adminService.getLayout).mockResolvedValue({
      levels: [{
        id: 8,
        floor: 2,
        name: 'Segundo piso',
        rooms: [{ id: 81, name: 'Entrada', type: 'DOOR', deviceIds: [42] }],
      }],
    })
    renderPage()

    const roomName = await screen.findByLabelText('Nombre del ambiente')
    expect(roomName).toHaveValue('Entrada')
    await user.clear(roomName)
    await user.type(roomName, 'Acceso')
    await user.click(screen.getByRole('button', { name: 'Guardar layout' }))

    await waitFor(() => {
      expect(adminService.saveLayout).toHaveBeenCalledWith({
        levels: [{
          id: 8,
          floor: 2,
          name: 'Segundo piso',
          rooms: [{ id: 81, name: 'Acceso', type: 'DOOR', deviceIds: [42] }],
        }],
      })
    })
  })
})
