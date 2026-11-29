import { AlertTriangle, BellRing, ChevronLeft, ChevronRight, FileJson, Filter, Search, Upload } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'

import { useI18n } from '../../../i18n/I18nProvider'
import { ApiError } from '../../../types/api-error'
import { useBuildingUnits, useBuildings, useBulkRegisterDevices, useBulkRegisterDevicesCsv, useScheduleDrill, useScheduledDrills, useTriggerAllAlarms } from '../hooks/useBuildingManagement'
import { validateDeviceCsv, validateDeviceJson } from '../utils/csvValidation'
import type { BulkRow } from '../types'
import { BuildingHealthDashboard } from './BuildingHealthDashboard'
import { AnalyticsDashboard } from '../../analytics/components/AnalyticsDashboard'

type Translator = ReturnType<typeof useI18n>['t']

function translateDrillStatus(status: string, t: Translator) {
  const keys: Record<string, Parameters<Translator>[0]> = {
    PENDING: 'schedulePending',
    EXECUTED: 'scheduleExecuted',
    CANCELLED: 'scheduleCancelled',
  }
  return keys[status] ? t(keys[status]) : status
}

const pageSize = 3
const csvTemplate = 'deviceCode,macAddress,alias\r\nQX-001,AA:BB:CC:DD:EE:FF,Puerta principal\r\n'

export function BuildingManagement() {
  const { t, locale } = useI18n()
  const { data: units = [], isLoading } = useBuildingUnits()
  const buildingsQuery = useBuildings()
  const buildings = buildingsQuery.data ?? []
  const alarmMutation = useTriggerAllAlarms()
  const csvMutation = useBulkRegisterDevicesCsv()
  const jsonMutation = useBulkRegisterDevices()
  const [buildingId, setBuildingId] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [page, setPage] = useState(0)
  const [preview, setPreview] = useState<BulkRow[]>([])
  const [fileError, setFileError] = useState('')
  const [serverInvalidRows, setServerInvalidRows] = useState<number[]>([])
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [confirmStep, setConfirmStep] = useState(0)
  const [scheduledAt, setScheduledAt] = useState('')
  const [drillDescription, setDrillDescription] = useState('')
  const scheduleMutation = useScheduleDrill()
  const parsedBuildingId = Number(buildingId)
  const drillsQuery = useScheduledDrills(parsedBuildingId)
  const filtered = useMemo(
    () => units.filter((unit) => (filter === 'ALL' || unit.status === filter) && `${unit.unit} ${unit.resident}`.toLowerCase().includes(search.toLowerCase())),
    [filter, search, units],
  )
  const visible = filtered.slice(page * pageSize, (page + 1) * pageSize)
  const hasInvalidRows = preview.some((row) => row.error)
  const canSubmitFile = Boolean(selectedFile && preview.length > 0 && !fileError && !hasInvalidRows)
  const isRegistering = csvMutation.isPending || jsonMutation.isPending

  useEffect(() => {
    if (!buildingId && buildings.length > 0) setBuildingId(String(buildings[0].id))
  }, [buildingId, buildings])

  const parseFile = async (file: File) => {
    setSelectedFile(file)
    setPreview([])
    setFileError('')
    setServerInvalidRows([])

    try {
      const contents = await file.text()
      if (file.name.toLowerCase().endsWith('.json')) {
        const result = validateDeviceJson(JSON.parse(contents) as unknown, t)
        setPreview(result.rows)
        setFileError(result.fileError ?? '')
      } else {
        const result = validateDeviceCsv(contents, t)
        setPreview(result.rows)
        setFileError(result.fileError ?? '')
      }
    } catch {
      setFileError(t('fileReadError'))
    }
  }

  const submitCsv = async () => {
    if (!canSubmitFile || !selectedFile || !Number.isInteger(parsedBuildingId) || parsedBuildingId <= 0) {
      toast.error(t('invalidBulkFileAndBuilding'))
      return
    }

    try {
      const isCsv = selectedFile.name.toLowerCase().endsWith('.csv')
      const result = isCsv
        ? await csvMutation.mutateAsync({ buildingId: parsedBuildingId, file: selectedFile })
        : await jsonMutation.mutateAsync({ buildingId: parsedBuildingId, devices: JSON.parse(await selectedFile.text()) })
      const registered = 'registered' in result ? result.registered : undefined
      toast.success(
        result.message ??
          (isCsv && 'registeredCount' in result
            ? t('csvImportSuccess')
                .replace('{registered}', String(result.registeredCount))
                .replace('{skipped}', String(result.skippedCount ?? 0))
            : registered === undefined
            ? t('devicesRegistered')
            : `${registered} ${t('devicesRegistered')}`),
      )
      setSelectedFile(null)
      setPreview([])
      setFileError('')
      setServerInvalidRows([])
    } catch (error) {
      if (error instanceof ApiError) {
        setServerInvalidRows(error.invalidRows ?? [])
        toast.error(error.message)
      } else {
        toast.error(t('deviceFileRegistrationError'))
      }
    }
  }

  const submitScheduledDrill = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!Number.isInteger(parsedBuildingId) || parsedBuildingId <= 0 || !scheduledAt) {
      toast.error(t('selectBuildingAndScheduleDate'))
      return
    }

    try {
      await scheduleMutation.mutateAsync({
        buildingId: parsedBuildingId,
        scheduledAt: new Date(scheduledAt).toISOString(),
        description: drillDescription.trim() || undefined,
      })
      setScheduledAt('')
      setDrillDescription('')
      toast.success(t('drillScheduled'))
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t('drillScheduleError'))
    }
  }

  const confirmAlarm = async () => {
    if (confirmStep === 1) {
      setConfirmStep(2)
      return
    }

    try {
      const result = await alarmMutation.mutateAsync(Number(buildingId))
      toast.success(`${t('commonAlarmsActivated')} ${result.devicesAffected} ${t('devices')}.`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t('commonAlarmsActivationError'))
    } finally {
      setConfirmStep(0)
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-line bg-panel p-5">
        <label className="block max-w-md text-sm text-slate-300">{t('building')}
          <select value={buildingId} onChange={(event) => setBuildingId(event.target.value)} disabled={buildingsQuery.isLoading || buildings.length === 0} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-white">
            {buildings.length === 0 && <option value="">{buildingsQuery.isLoading ? t('loadingBuildings') : t('noBuildingsAvailable')}</option>}
            {buildings.map((building) => <option key={building.id} value={building.id}>{building.name}</option>)}
          </select>
        </label>
        {buildingsQuery.isError && <p className="mt-2 text-sm text-red-300" role="alert">{t('buildingsLoadError')}</p>}
      </section>

      <BuildingHealthDashboard buildingId={parsedBuildingId} />
      {parsedBuildingId > 0 && <AnalyticsDashboard buildingId={parsedBuildingId} showBattery={false} />}

      <section className="grid gap-4 xl:grid-cols-2">
        <form onSubmit={submitScheduledDrill} className="space-y-3 rounded-2xl border border-line bg-panel p-5">
          <h2 className="font-semibold text-white">{t('scheduleDrill')}</h2>
          <label className="block text-xs text-slate-400">{t('scheduledAt')}
            <input type="datetime-local" required value={scheduledAt} onChange={(event) => setScheduledAt(event.target.value)} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-white" />
          </label>
          <label className="block text-xs text-slate-400">{t('description')}
            <input value={drillDescription} onChange={(event) => setDrillDescription(event.target.value)} maxLength={240} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-white" />
          </label>
          <button type="submit" disabled={scheduleMutation.isPending || parsedBuildingId <= 0} className="rounded-xl bg-amber px-4 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-50">
            {scheduleMutation.isPending ? t('schedulingDrill') : t('scheduleDrill')}
          </button>
        </form>

        <section className="rounded-2xl border border-line bg-panel p-5">
          <h2 className="font-semibold text-white">{t('scheduledDrills')}</h2>
          {drillsQuery.isLoading ? (
            <p className="mt-3 text-sm text-slate-400">{t('loadingScheduledDrills')}</p>
          ) : drillsQuery.isError ? (
            <p className="mt-3 text-sm text-red-300" role="alert">{t('scheduledDrillsLoadError')}</p>
          ) : drillsQuery.data?.length ? (
            <ul className="mt-3 space-y-2">
              {drillsQuery.data.map((drill) => (
                <li key={drill.id} className="rounded-xl bg-canvas p-3">
                  <p className="text-sm font-medium text-white">{new Date(drill.scheduledAt).toLocaleString(locale === 'en' ? 'en-US' : 'es-PE')}</p>
                  {drill.description && <p className="mt-1 text-sm text-slate-400">{drill.description}</p>}
                  <span className="mt-2 inline-block text-xs text-amber">{translateDrillStatus(drill.status, t)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-400">{t('noScheduledDrills')}</p>
          )}
        </section>
      </section>

      <section className="rounded-2xl border border-line bg-panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-amber">{t('buildingSupervisor')}</p>
            <h1 className="mt-1 text-2xl font-semibold text-white">{t('buildingManagement')}</h1>
          </div>
          <button type="button" onClick={() => setConfirmStep(1)} className="inline-flex items-center gap-2 rounded-xl bg-danger px-4 py-3 text-sm font-semibold text-white">
            <BellRing className="h-4 w-4" />{t('activateCommonAlarms')}
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-3 md:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-slate-400">
            <Search className="h-4 w-4" />
            <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(0) }} placeholder={t('searchUnitResident')} className="w-full bg-transparent text-white outline-none" />
          </label>
          <label className="flex items-center gap-2 rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-slate-300">
            <Filter className="h-4 w-4" />
            <select value={filter} onChange={(event) => { setFilter(event.target.value); setPage(0) }} className="bg-transparent outline-none" aria-label={t('filterUnitsByStatus')}>
              <option value="ALL">{t('all')}</option>
              <option value="SAFE">{t('safe')}</option>
              <option value="ALERT">{t('inAlert')}</option>
              <option value="OFFLINE">{t('offline')}</option>
            </select>
          </label>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr className="border-b border-line">
                <th className="py-3 pr-4">{t('b2bUnit')}</th>
                <th className="py-3 pr-4">{t('b2bResident')}</th>
                <th className="py-3 pr-4">{t('b2bStatus')}</th>
                <th className="py-3 pr-4">{t('devices')}</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={4} className="py-8 text-center text-slate-400">{t('loadingUnits')}</td></tr>
              ) : visible.length === 0 ? (
                <tr><td colSpan={4} className="py-8 text-center text-slate-400">{t('noUnitsMatch')}</td></tr>
              ) : visible.map((unit) => (
                <tr key={unit.id} className="border-b border-line">
                  <td className="py-3 pr-4 font-medium text-white">{unit.unit}</td>
                  <td className="py-3 pr-4 text-slate-300">{unit.resident}</td>
                  <td className="py-3 pr-4"><span className={`rounded-full px-2 py-1 text-xs ${unit.status === 'ALERT' ? 'bg-danger/15 text-red-200' : unit.status === 'OFFLINE' ? 'bg-warning/15 text-amber' : 'bg-success/15 text-green-200'}`}>{unit.status === 'SAFE' ? t('safe') : unit.status === 'ALERT' ? t('inAlert') : t('offline')}</span></td>
                  <td className="py-3 pr-4 text-slate-300">{unit.devices}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
          <span>{filtered.length} {t('units')}</span>
          <div className="flex items-center gap-2">
            <button type="button" disabled={page === 0} onClick={() => setPage((current) => current - 1)} className="rounded-lg border border-line p-2 disabled:opacity-40" aria-label={t('previousPage')}><ChevronLeft className="h-4 w-4" /></button>
            <span>{page + 1}</span>
            <button type="button" disabled={(page + 1) * pageSize >= filtered.length} onClick={() => setPage((current) => current + 1)} className="rounded-lg border border-line p-2 disabled:opacity-40" aria-label={t('nextPage')}><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-panel p-5" aria-labelledby="bulk-upload-title">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="bulk-upload-title" className="font-semibold text-white">{t('bulkDeviceRegistration')}</h2>
            <p className="mt-1 text-sm text-slate-400">{t('bulkUploadDescription')}</p>
          </div>
          <FileJson className="h-6 w-6 text-amber" aria-hidden="true" />
        </div>

        <div className="mt-4">
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-line p-6 text-sm text-slate-300 hover:border-amber hover:text-amber">
            <Upload className="h-5 w-5" />{selectedFile?.name ?? t('selectCsvJson')}
            <input type="file" accept=".csv,.json,application/json,text/csv" onChange={(event) => { const file = event.target.files?.[0]; if (file) void parseFile(file) }} className="sr-only" aria-label={t('selectCsvJson')} />
          </label>
        </div>
        <p className="mt-3 text-xs text-slate-400">
          {t('csvColumnsHelp')}{' '}
          <a href={`data:text/csv;charset=utf-8,${encodeURIComponent(csvTemplate)}`} download="quakexit-devices-template.csv" className="font-medium text-amber underline">
            {t('downloadTemplate')}
          </a>
        </p>

        {fileError && <p className="mt-4 rounded-lg border border-danger/40 bg-danger/10 p-3 text-sm text-red-200" role="alert">{fileError}</p>}
        {preview.length > 0 && (
          <div className="mt-4 space-y-2" aria-live="polite">
            <p className="text-sm text-slate-300">
              {preview.filter((row) => !row.error).length} {t('validRows')} · {preview.filter((row) => row.error).length} {t('invalidRows')}
            </p>
            {preview.map((row) => (
              <div key={row.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-canvas p-3 text-sm">
                <span className="text-slate-300">{t('row')} {row.line} · {row.deviceCode || t('noDeviceCode')} · {row.alias || t('noAlias')} · {row.macAddress || t('noMacAddress')}</span>
                {row.error ? <span className="flex items-center gap-1 text-red-300"><AlertTriangle className="h-4 w-4 shrink-0" />{row.error}</span> : <span className="text-success">{t('ready')}</span>}
              </div>
            ))}
          </div>
        )}
        {serverInvalidRows.length > 0 && (
          <p className="mt-4 rounded-lg border border-danger/40 bg-danger/10 p-3 text-sm text-red-200" role="alert">
            {t('serverRejectedRows')} {serverInvalidRows.join(', ')}
          </p>
        )}
        <button type="button" onClick={() => void submitCsv()} disabled={!canSubmitFile || isRegistering} className="mt-4 rounded-xl bg-amber px-4 py-2.5 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50">
          {isRegistering ? t('registering') : t('registerDevicesFromFile')}
        </button>
      </section>

      {confirmStep > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4" role="dialog" aria-modal="true" aria-labelledby="alarm-title">
          <div className="w-full max-w-md rounded-2xl border border-line bg-panel p-6">
            <AlertTriangle className="h-7 w-7 text-danger" aria-hidden="true" />
            <h2 id="alarm-title" className="mt-4 text-lg font-semibold text-white">{confirmStep === 1 ? t('activateCommonAlarms') : t('finalConfirmation')}</h2>
            <p className="mt-2 text-sm text-slate-300">{confirmStep === 1 ? t('commonAlarmsWarning') : t('confirmBuildingWideAlarm')}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setConfirmStep(0)} className="rounded-xl border border-line px-4 py-2 text-sm text-slate-300">{t('cancel')}</button>
              <button type="button" onClick={() => void confirmAlarm()} disabled={alarmMutation.isPending} className="rounded-xl bg-danger px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{confirmStep === 1 ? t('continue') : alarmMutation.isPending ? t('activating') : t('activateNow')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
