import { useQuery } from '@tanstack/react-query'
import { Activity, BatteryCharging, ShieldAlert, Wifi, Zap } from 'lucide-react'

import { useI18n } from '../i18n/I18nProvider'
import { HomeTwin } from '../features/home-twin/HomeTwin'
import { EarthquakeDashboard } from '../features/earthquakes/components/EarthquakeDashboard'
import { ResidentSafetyPanel } from '../features/devices/components/ResidentSafetyPanel'
import { AnalyticsDashboard } from '../features/analytics/components/AnalyticsDashboard'
import { usePropertyLayout } from '../features/property/hooks/usePropertyLayout'
import { getBuildingDashboardOverview } from '../features/b2b/api/buildingApi'
import { deviceService } from '../services/deviceService'
import { useAuthStore } from '../store/authStore'
import type { DeviceRecord } from '../types/device'

const buildingRoles = new Set(['B2B_SUPERVISOR', 'B2B_ADMIN', 'BUILDING_ADMIN', 'SYSTEM_ADMIN'])

function formatLastConnection(devices: DeviceRecord[], locale: string) {
  const latestTimestamp = devices
    .map((device) => new Date(device.lastSeen).getTime())
    .filter(Number.isFinite)
    .reduce<number | null>((latest, timestamp) => latest === null || timestamp > latest ? timestamp : latest, null)

  if (latestTimestamp === null) return null

  const seconds = Math.round((latestTimestamp - Date.now()) / 1000)
  const absoluteSeconds = Math.abs(seconds)
  const [value, unit] = absoluteSeconds < 60
    ? [seconds, 'second']
    : absoluteSeconds < 3600
      ? [Math.round(seconds / 60), 'minute']
      : absoluteSeconds < 86_400
        ? [Math.round(seconds / 3600), 'hour']
        : [Math.round(seconds / 86_400), 'day']

  return new Intl.RelativeTimeFormat(locale === 'en' ? 'en' : 'es', { numeric: 'auto' }).format(value, unit as Intl.RelativeTimeFormatUnit)
}

export function DashboardPage() {
  const user = useAuthStore((state) => state.user)
  const role = user?.role
  const { locale, t } = useI18n()
  const isResident = role === 'HOMEOWNER' || role === 'OWNER' || role === 'RENTER'
  const isBuildingDashboard = role !== undefined && buildingRoles.has(role)
  const devicesQuery = useQuery({
    queryKey: ['dashboard', 'devices', user?.id],
    queryFn: deviceService.list,
    enabled: Boolean(user?.id) && !isBuildingDashboard,
    refetchInterval: 30_000,
  })
  const buildingOverviewQuery = useQuery({
    queryKey: ['dashboard', 'building-overview', user?.id],
    queryFn: getBuildingDashboardOverview,
    enabled: Boolean(user?.id) && isBuildingDashboard,
    refetchInterval: 30_000,
  })
  const layoutQuery = usePropertyLayout(isResident)
  const devices = devicesQuery.data ?? []
  const buildingOverview = buildingOverviewQuery.data
  const isLoading = isBuildingDashboard ? buildingOverviewQuery.isLoading : devicesQuery.isLoading
  const hasError = isBuildingDashboard ? buildingOverviewQuery.isError : devicesQuery.isError
  const hasData = !isLoading && !hasError
  const totalDevices = isBuildingDashboard ? buildingOverview?.totalDevices : devices.length
  const onlineDevices = isBuildingDashboard ? buildingOverview?.onlineDevices : devices.filter((device) => device.status === 'ONLINE').length
  const offlineDevices = isBuildingDashboard ? buildingOverview?.offlineDevices : devices.filter((device) => device.status === 'OFFLINE').length
  const alertDevices = isBuildingDashboard ? buildingOverview?.alertDevices : devices.filter((device) => device.status === 'ALERT').length
  const batteryReadings = !isBuildingDashboard ? devices.map((device) => device.battery).filter(Number.isFinite) : []
  const minimumBattery = batteryReadings.length > 0 ? Math.min(...batteryReadings) : null
  const lastConnection = !isBuildingDashboard ? formatLastConnection(devices, locale) : null
  const hasAttention = (alertDevices ?? 0) > 0 || (offlineDevices ?? 0) > 0
  const unavailable = t('dashboardDataUnavailable')
  const loadingValue = t('dashboardDataLoading')
  const statusValue = !hasData
    ? isLoading ? loadingValue : unavailable
    : totalDevices === 0
      ? t('noTelemetryData')
      : hasAttention ? t('systemNeedsAttention') : t('statusNormal')
  const statusTone = hasAttention ? 'text-danger' : !hasData || totalDevices === 0 ? 'text-slate-500' : 'text-success'
  const onlineValue = !hasData
    ? isLoading ? loadingValue : unavailable
    : `${onlineDevices ?? 0}/${totalDevices ?? 0}`
  const batteryValue = !hasData
    ? isLoading ? loadingValue : unavailable
    : minimumBattery === null ? unavailable : `${minimumBattery}%`
  const alertValue = !hasData
    ? isLoading ? loadingValue : unavailable
    : String(alertDevices ?? 0)
  const connectionValue = !hasData
    ? isLoading ? loadingValue : unavailable
    : lastConnection ?? unavailable
  const devicesWithKnownLocks = devices.filter((device) => device.lockStatus !== 'UNKNOWN')
  const devicesWithKnownLights = devices.filter((device) => device.lightStatus !== 'UNKNOWN')
  const activeLightCount = devicesWithKnownLights.filter((device) => device.lightStatus === 'ON').length
  const knownLockedCount = devicesWithKnownLocks.filter((device) => device.lockStatus === 'LOCKED').length
  const layoutZones = layoutQuery.data?.levels.reduce((total, level) => total + level.cards.length, 0)

  const stats = [
    { label: t('systemStatus'), value: statusValue, tone: statusTone },
    { label: t('devicesOnline'), value: onlineValue, tone: 'text-info' },
    { label: t('minimumBattery'), value: batteryValue, tone: 'text-warning' },
    { label: t('deviceAlerts'), value: alertValue, tone: 'text-danger' },
    { label: t('lastConnection'), value: connectionValue, tone: 'text-slate-700' },
  ]

  const services = [
    {
      name: t('locks'),
      status: hasData && !isBuildingDashboard && devicesWithKnownLocks.length > 0
        ? `${knownLockedCount}/${devicesWithKnownLocks.length}`
        : hasData ? unavailable : isLoading ? loadingValue : unavailable,
      latency: '18 ms',
      icon: ShieldAlert,
      tone: 'text-slate-500',
    },
    {
      name: t('lights'),
      status: hasData && !isBuildingDashboard && devicesWithKnownLights.length > 0
        ? `${activeLightCount}/${devicesWithKnownLights.length}`
        : hasData ? unavailable : isLoading ? loadingValue : unavailable,
      latency: '24 ms',
      icon: Zap,
      tone: 'text-success',
    },
    { name: t('accelerometer'), status: t('monitoring'), latency: '11 ms', icon: Activity, tone: 'text-slate-500' },
    { name: t('batteryLabel'), status: batteryValue, latency: '42 ms', icon: BatteryCharging, tone: 'text-warning' },
    { name: t('connectivity'), status: onlineValue, latency: '19 ms', icon: Wifi, tone: 'text-info' },
  ]

  return (
    <div className="space-y-6">
      <EarthquakeDashboard />
      {user?.id && <AnalyticsDashboard userId={user.id} />}
      {isResident && <ResidentSafetyPanel />}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className={`text-2xl font-semibold ${stat.tone}`}>{stat.value}</span>
              <Activity className="h-5 w-5 text-slate-400" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_0.7fr]">
        <section className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{t('home')}</p>
              <h2 className="text-xl font-semibold text-slate-900">{t('digitalTwinHome')}</h2>
            </div>
            <button type="button" onClick={() => window.location.assign('/simulation')} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">
              {t('playEvacuation')}
            </button>
          </div>
          <HomeTwin
            devicesOnline={hasData ? onlineDevices : undefined}
            totalDevices={hasData ? totalDevices : undefined}
            monitoredZones={layoutZones}
            layoutConfigured={layoutQuery.data ? layoutQuery.data.levels.length > 0 : layoutQuery.isLoading || layoutQuery.isError ? undefined : false}
            activeLights={!isBuildingDashboard && hasData ? activeLightCount : undefined}
          />
        </section>

        <aside className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">{t('iotServices')}</h3>
            <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusTone === 'text-danger' ? 'bg-danger/10 text-danger' : statusTone === 'text-success' ? 'bg-success/10 text-success' : 'bg-slate-100 text-slate-500'}`}>{statusValue}</span>
          </div>
          {hasError && <p className="mb-3 text-xs text-red-600" role="alert">{t('dashboardDataUnavailable')}</p>}
          <div className="space-y-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <div key={service.name} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${service.tone}`} />
                    <div>
                      <p className="text-sm font-medium text-slate-800">{service.name}</p>
                      <p className="text-xs text-slate-500">{service.latency}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-700">{service.status}</span>
                </div>
              )
            })}
          </div>
        </aside>
      </div>
    </div>
  )
}
