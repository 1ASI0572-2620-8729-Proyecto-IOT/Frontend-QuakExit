import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '../i18n/I18nProvider'
import { HomeTwin } from '../features/home-twin/HomeTwin'
import { useAuthStore } from '../store/authStore'
import { AppLayout } from './AppLayout'

vi.mock('../hooks/useSubscription', () => ({
  useCurrentSubscription: () => ({
    isLoading: false,
    isSuccess: true,
    data: { subscription: {} },
  }),
}))

describe('AppLayout language switcher', () => {
  beforeEach(() => {
    window.localStorage.removeItem('quakexit-locale')
    useAuthStore.setState({ token: 'test-token', refreshToken: 'test-refresh-token', user: null })
  })

  it('switches the application language from an internal page and lets the user log out', async () => {
    const user = userEvent.setup()

    render(
      <I18nProvider>
        <MemoryRouter initialEntries={['/devices']}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/devices" element={<HomeTwin layoutConfigured />} />
            </Route>
            <Route path="/login" element={<p>Login screen</p>} />
          </Routes>
        </MemoryRouter>
      </I18nProvider>,
    )

    expect(screen.getByText('Panel operativo')).toBeInTheDocument()
    expect(screen.getByText('Layout configurado')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Cambiar a inglés' }))

    expect(screen.getByText('Operations panel')).toBeInTheDocument()
    expect(screen.getByText('Layout configured')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Devices' })).toHaveLength(2)
    expect(window.localStorage.getItem('quakexit-locale')).toBe('en')

    await user.click(screen.getByRole('button', { name: 'Log out' }))

    expect(screen.getByText('Login screen')).toBeInTheDocument()
    expect(useAuthStore.getState().token).toBeNull()
    expect(useAuthStore.getState().refreshToken).toBeNull()
  })
})
