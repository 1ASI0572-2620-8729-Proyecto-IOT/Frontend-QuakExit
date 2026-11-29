import { useQuery } from '@tanstack/react-query'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useState } from 'react'

import { useI18n } from '../../../i18n/I18nProvider'
import { getBatteryStatus } from '../../devices/api/batteryApi'
import { getResponseMetrics } from '../../../services/analyticsService'

export function AnalyticsDashboard({
  buildingId,
  userId,
  showBattery = true,
}: {
  buildingId?: number
  userId?: string
  showBattery?: boolean
}) {
  const { t } = useI18n()
  const [dateRange, setDateRange] = useState({ from: '', to: '' })
  const [appliedRange, setAppliedRange] = useState({ from: '', to: '' })
  const filters = {
    buildingId,
    userId,
    from: appliedRange.from ? new Date(appliedRange.from).toISOString() : undefined,
    to: appliedRange.to ? new Date(`${appliedRange.to}T23:59:59`).toISOString() : undefined,
  }
  const metricsQuery = useQuery({
    queryKey: ['analytics', 'response-metrics', buildingId ?? null, userId ?? null, filters.from, filters.to],
    queryFn: () => getResponseMetrics(filters),
    enabled: Boolean(buildingId || userId),
  })
  const batteriesQuery = useQuery({
    queryKey: ['analytics', 'battery-status'],
    queryFn: getBatteryStatus,
    enabled: showBattery,
    refetchInterval: 30_000,
  })
  const metrics = metricsQuery.data
  const latencyData = metrics
    ? [
        { name: t('averageResponseTime'), value: metrics.avgResponseMs },
        { name: t('p95ResponseTime'), value: metrics.p95ResponseMs },
      ]
    : []
  const batteryData = (batteriesQuery.data ?? []).map((device) => ({
    name: device.alias ?? device.deviceCode ?? `${t('device')} ${device.deviceId}`,
    battery: device.level,
  }))

  return (
    <section className="space-y-4 rounded-2xl border border-line bg-panel p-5" aria-labelledby="analytics-title">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-amber">{t('analytics')}</p>
        <h2 id="analytics-title" className="mt-1 text-xl font-semibold text-white">{t('responseMetrics')}</h2>
      </div>
      <form onSubmit={(event) => {
        event.preventDefault()
        setAppliedRange(dateRange)
      }} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <label className="text-xs text-slate-400">{t('from')}
          <input type="date" value={dateRange.from} onChange={(event) => setDateRange((range) => ({ ...range, from: event.target.value }))} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-white" />
        </label>
        <label className="text-xs text-slate-400">{t('until')}
          <input type="date" value={dateRange.to} onChange={(event) => setDateRange((range) => ({ ...range, to: event.target.value }))} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-white" />
        </label>
        <button type="submit" className="self-end rounded-lg bg-amber px-4 py-2 text-sm font-semibold text-slate-950">{t('apply')}</button>
      </form>
      {metricsQuery.isError ? (
        <p className="text-sm text-red-300" role="alert">{t('responseMetricsLoadError')}</p>
      ) : metricsQuery.isLoading ? (
        <p className="text-sm text-slate-400">{t('loadingAnalytics')}</p>
      ) : metrics && (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Metric label={t('averageResponseTime')} value={`${metrics.avgResponseMs} ms`} />
            <Metric label={t('p95ResponseTime')} value={`${metrics.p95ResponseMs} ms`} />
            <Metric label={t('complianceUnderFiveSeconds')} value={`${metrics.complianceRateUnder5s}%`} />
          </div>
          <div className="h-56 rounded-xl bg-canvas p-3" role="img" aria-label={t('responseLatencyChart')}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData}>
                <CartesianGrid stroke="#263650" strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis unit=" ms" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip formatter={(value) => [`${value ?? 0} ms`, t('latency')]} contentStyle={{ background: '#111C2E', border: '1px solid #263650', borderRadius: 12 }} />
                <Bar dataKey="value" fill="#F5B942" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
      {showBattery && (
        <div>
          <h3 className="font-semibold text-white">{t('batteryByDevice')}</h3>
          {batteriesQuery.isError ? (
            <p className="mt-2 text-sm text-red-300" role="alert">{t('batteryMetricsLoadError')}</p>
          ) : batteriesQuery.isLoading ? (
            <p className="mt-2 text-sm text-slate-400">{t('loadingBatteryMetrics')}</p>
          ) : batteryData.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400">{t('noBatteryMetrics')}</p>
          ) : (
            <div className="mt-2 h-56 rounded-xl bg-canvas p-3" role="img" aria-label={t('batteryChart')}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={batteryData}>
                  <CartesianGrid stroke="#263650" strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                  <YAxis domain={[0, 100]} unit="%" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                  <Tooltip formatter={(value) => [`${value ?? 0}%`, t('batteryLabel')]} contentStyle={{ background: '#111C2E', border: '1px solid #263650', borderRadius: 12 }} />
                  <Bar dataKey="battery" fill="#38BDF8" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </section>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-canvas p-4">
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-semibold text-white">{value}</p>
    </div>
  )
}
