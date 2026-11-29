import { AlertTriangle, Building2, CircleCheck, WifiOff } from 'lucide-react'

import { useI18n } from '../../../i18n/I18nProvider'
import { useBuildingDashboard } from '../hooks/useBuildingManagement'
import type { DeviceHealthMetrics } from '../types'
import { useState } from 'react'

export function BuildingHealthDashboard({ buildingId }: { buildingId: number }) {
  const { t } = useI18n()
  const [tower, setTower] = useState('')
  const [floor, setFloor] = useState('')
  const {
    data: availableFilters,
    isLoading: filtersLoading,
    isError: filtersError,
  } = useBuildingDashboard(buildingId)
  const { data, isLoading, isError, error, refetch, isFetching } =
    useBuildingDashboard(buildingId, tower, floor)

  if (buildingId <= 0) {
    return <p className="rounded-xl border border-line bg-panel p-4 text-sm text-slate-400">{t('selectBuildingToViewDashboard')}</p>
  }

  if (filtersLoading || isLoading) {
    return (
      <section className="rounded-2xl border border-line bg-panel p-5" aria-label={t('b2bDashboardLoadingLabel')}>
        <p className="animate-pulse text-sm text-slate-400">{t('b2bLoadingHealth')}</p>
      </section>
    )
  }

  if (filtersError || isError || !data) {
    return (
      <section className="rounded-2xl border border-danger/40 bg-danger/10 p-5" role="alert">
        <p className="text-sm text-red-200">
          {error instanceof Error
            ? error.message
            : t('b2bDashboardLoadError')}
        </p>
        <button type="button" onClick={() => void refetch()} disabled={isFetching} className="mt-3 rounded-lg border border-danger/50 px-3 py-2 text-sm text-red-100 disabled:opacity-50">
          {t('retry')}
        </button>
      </section>
    )
  }

  const summary = [
    { label: t('totalDevices'), value: data.totalDevices, icon: Building2, color: 'text-slate-200' },
    { label: t('online'), value: data.onlineDevices, icon: CircleCheck, color: 'text-success' },
    { label: t('offline'), value: data.offlineDevices, icon: WifiOff, color: 'text-warning' },
    { label: t('alerts'), value: data.alertDevices, icon: AlertTriangle, color: 'text-danger' },
  ]
  const additionalSummary = [
    { label: t('departments'), value: data.departmentCount ?? Object.keys(data.floors).length },
    { label: t('onlinePercentage'), value: `${(data.onlinePercentage ?? (data.totalDevices ? data.onlineDevices * 100 / data.totalDevices : 0)).toFixed(2)}%` },
    { label: t('activeAlerts'), value: data.activeAlerts ?? data.alertDevices },
  ]

  return (
    <section className="space-y-4 rounded-2xl border border-line bg-panel p-5" aria-labelledby="building-health-title">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-amber">{t('b2bDashboardTitle')}</p>
        <h2 id="building-health-title" className="mt-1 text-xl font-semibold text-white">{t('deviceHealthOverview')}</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs text-slate-400">{t('towerFilter')}
          <select value={tower} onChange={(event) => setTower(event.target.value)} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-white">
            <option value="">{t('allTowers')}</option>
            {Object.keys(availableFilters?.towers ?? {}).map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-xs text-slate-400">{t('floorFilter')}
          <select value={floor} onChange={(event) => setFloor(event.target.value)} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-white">
            <option value="">{t('allFloors')}</option>
            {Object.keys(availableFilters?.floors ?? {}).map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-xl bg-canvas p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
              <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
            </div>
            <p className={`mt-2 text-2xl font-semibold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {additionalSummary.map(({ label, value }) => (
          <div key={label} className="rounded-xl bg-canvas p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
            <p className="mt-2 text-xl font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <HealthGroup title={t('byFloor')} metrics={data.floors} t={t} />
        <HealthGroup title={t('byTower')} metrics={data.towers} t={t} />
      </div>
    </section>
  )
}

function HealthGroup({
  title,
  metrics,
  t,
}: {
  title: string
  metrics: Record<string, DeviceHealthMetrics>
  t: ReturnType<typeof useI18n>['t']
}) {
  const entries = Object.entries(metrics)

  return (
    <section className="rounded-xl border border-line bg-canvas p-4">
      <h3 className="font-semibold text-white">{title}</h3>
      {entries.length === 0 ? (
        <p className="mt-3 text-sm text-slate-400">{t('noDataAvailable')}</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {entries.map(([name, value]) => (
            <li key={name} className="rounded-lg bg-panel p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-200">{name}</span>
                <span className="text-xs text-slate-400">{value.total} {t('devices')}</span>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                <span className="text-success">{t('onlineCount')}: {value.online}</span>
                {' · '}
                <span className="text-warning">{t('offlineCount')}: {value.offline}</span>
                {' · '}
                <span className="text-danger">{t('alertCount')}: {value.alert}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
