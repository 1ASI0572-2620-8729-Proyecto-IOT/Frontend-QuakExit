import { Activity, BellRing, CircleUserRound, CreditCard, LayoutDashboard, LogOut, Menu, Settings, ShieldAlert, Smartphone, X } from 'lucide-react'
import { ClipboardList } from 'lucide-react'
import { useState } from 'react'
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

import { useI18n } from '../i18n/I18nProvider'
import { translateUserRole } from '../i18n/formatters'
import { useCurrentSubscription } from '../hooks/useSubscription'
import { useAuthStore } from '../store/authStore'

export function AppLayout() {
  const user = useAuthStore((state) => state.user)
  const location = useLocation()
  const subscription = useCurrentSubscription()
  const { locale, setLocale, t } = useI18n()
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isEnglish = locale === 'en'

  const navItems = [
    { to: '/dashboard', label: isEnglish ? 'Dashboard' : 'Panel', icon: LayoutDashboard },
    { to: '/devices', label: isEnglish ? 'Devices' : 'Dispositivos', icon: Smartphone },
    { to: '/simulation', label: isEnglish ? 'Simulation' : 'Simulacro', icon: Activity },
    { to: '/profile', label: isEnglish ? 'My profile' : 'Mi perfil', icon: CircleUserRound },
    { to: '/subscription', label: isEnglish ? 'Subscription' : 'Suscripción', icon: CreditCard },
    { to: '/emergencies', label: isEnglish ? 'Emergencies' : 'Emergencias', icon: ShieldAlert },
    { to: '/operations', label: isEnglish ? 'Operations' : 'Operaciones', icon: ClipboardList },
  ]

  const closeMenu = () => setIsMenuOpen(false)
  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const canAccessWithoutSubscription = location.pathname === '/subscription' || location.pathname === '/profile'

  if (!canAccessWithoutSubscription && user?.role !== 'SYSTEM_ADMIN' && subscription.isLoading) {
    return <div className="flex min-h-screen items-center justify-center bg-canvas text-slate-300">{isEnglish ? 'Verifying your subscription...' : 'Verificando tu suscripción...'}</div>
  }

  if (!canAccessWithoutSubscription && user?.role !== 'SYSTEM_ADMIN' && subscription.isSuccess && !subscription.data.subscription) {
    return <Navigate to="/subscription" replace />
  }

  const navigation = (
    <nav className="space-y-2" aria-label={t('mainNavigation')}>
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={closeMenu}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-amber text-slate-950 shadow-[0_0_20px_rgba(245,185,66,0.18)]'
                : 'text-slate-300 hover:bg-panelMuted hover:text-white'
            }`
          }
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {label}
        </NavLink>
      ))}
      {user?.role === 'SYSTEM_ADMIN' && <NavLink to="/system-admin" onClick={closeMenu} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-amber text-slate-950' : 'text-slate-300 hover:bg-panelMuted hover:text-white'}`}><Settings className="h-4 w-4" />{isEnglish ? 'System settings' : 'Configuración del sistema'}</NavLink>}
      {(user?.role === 'B2B_SUPERVISOR' || user?.role === 'BUILDING_ADMIN' || user?.role === 'B2B_ADMIN' || user?.role === 'SYSTEM_ADMIN') && (
        <NavLink
          to="/building-admin"
          onClick={closeMenu}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              isActive ? 'bg-amber text-slate-950' : 'text-slate-300 hover:bg-panelMuted hover:text-white'
            }`
          }
        >
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          {isEnglish ? 'Building management' : 'Gestión de edificio'}
        </NavLink>
      )}
    </nav>
  )

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-72 border-r border-line bg-panel/70 p-5 md:flex md:flex-col">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber text-sm font-bold text-slate-950">
              QX
            </div>
            <div>
              <p className="text-lg font-semibold text-white">QuakExit</p>
              <p className="text-xs text-slate-400">TerraGuard</p>
            </div>
          </div>

          {navigation}

          <div className="mt-auto rounded-2xl border border-dashed border-line p-3 text-sm text-slate-400">
            <p className="font-medium text-slate-200">{isEnglish ? 'Protected system' : 'Sistema protegido'}</p>
            <p className="mt-1">{isEnglish ? 'Simulations, buildings and safe zones' : 'Simulacros, edificios y zonas seguras'}</p>
          </div>
        </aside>

        {isMenuOpen && (
          <div className="fixed inset-0 z-40 bg-slate-950/70 md:hidden" onClick={closeMenu} aria-hidden="true" />
        )}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-line bg-panel p-5 transition-transform md:hidden ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          aria-label={t('mobileMenu')}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-semibold text-white">QuakExit</span>
            <button type="button" onClick={closeMenu} className="rounded-lg p-2 text-slate-300"             aria-label={t('closeMenu')}>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          {navigation}
        </aside>

        <main className="min-w-0 flex-1 p-3 md:p-6">
          <header className="mb-6 flex items-center justify-between rounded-2xl border border-line bg-panel px-4 py-3 shadow-soft">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setIsMenuOpen(true)} className="rounded-lg p-2 text-slate-300 md:hidden"               aria-label={t('openMenu')}>
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{isEnglish ? 'Operations panel' : 'Panel operativo'}</p>
                <h1 className="text-xl font-semibold text-white">QuakExit {t('dashboardHeading')}</h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-full border border-line bg-canvas p-1" role="group" aria-label={t('languageLabel')}>
                <button
                  type="button"
                  onClick={() => setLocale('es')}
                  aria-label={t('switchToSpanish')}
                  aria-pressed={locale === 'es'}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${locale === 'es' ? 'bg-amber text-slate-950' : 'text-slate-300 hover:text-white'}`}
                >
                  ES
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  aria-label={t('switchToEnglish')}
                  aria-pressed={locale === 'en'}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${locale === 'en' ? 'bg-amber text-slate-950' : 'text-slate-300 hover:text-white'}`}
                >
                  EN
                </button>
              </div>
              <div className="relative rounded-full bg-panelMuted p-2 text-slate-300" aria-label={isEnglish ? '2 pending alerts' : '2 alertas pendientes'}>
                <BellRing className="h-4 w-4" aria-hidden="true" />
                <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-danger text-[8px] font-bold text-white">
                  2
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{user?.fullName ?? (isEnglish ? 'User' : 'Usuario')}</p>
                <p className="text-xs text-slate-400">{translateUserRole(user?.role, t)}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                aria-label={t('logout')}
                title={t('logout')}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-danger/40 px-2.5 py-2 text-sm font-medium text-red-200 transition hover:bg-danger/10"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t('logout')}</span>
              </button>
            </div>
          </header>

          <Outlet />
        </main>
      </div>
    </div>
  )
}
