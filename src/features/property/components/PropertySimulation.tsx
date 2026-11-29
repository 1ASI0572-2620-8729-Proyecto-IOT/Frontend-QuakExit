import { AlarmClock, DoorOpen, Edit3, Lightbulb, LockKeyhole, Minus, Plus, Save, ShieldAlert, Sparkles, SquareArrowUp, TimerReset, Trash2, Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

import { LottiePlaceholder } from '../../../shared/ui/LottiePlaceholder'
import { useI18n } from '../../../i18n/I18nProvider'
import { useCurrentSubscription } from '../../../hooks/useSubscription'
import { useAuthStore } from '../../../store/authStore'
import { usePropertyLayout, useSavePropertyLayout, useTriggerSimulation } from '../hooks/usePropertyLayout'
import type { PropertyCard, PropertyLayout } from '../types'

const cloneLayout = (layout: PropertyLayout): PropertyLayout => ({ levels: layout.levels.map((level) => ({ ...level, cards: level.cards.map((card) => ({ ...card })) })) })
const emptyLayout = (floorName: string): PropertyLayout => ({ levels: [{ id: 'new-level', floor: 1, name: floorName, cards: [] }] })

type DeviceCardProps = {
  card: PropertyCard
  evacuating: boolean
  editing: boolean
  onChange: (card: PropertyCard) => void
  onRemove: () => void
}

function DeviceCard({ card, evacuating, editing, onChange, onRemove }: DeviceCardProps) {
  const { t } = useI18n()
  const isDoor = card.type === 'DOOR'
  const stateLabels: Record<string, Parameters<typeof t>[0]> = {
    ONLINE: 'stateOnline',
    OFFLINE: 'stateOffline',
    OPEN: 'stateOpen',
    CLOSED: 'stateClosed',
  }
  return <motion.article animate={evacuating ? { borderColor: ['#263650', '#F5B942', '#263650'] } : {}} transition={{ duration: 1.2, repeat: evacuating ? Infinity : 0 }} className="rounded-xl border border-line bg-canvas p-4">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className={`rounded-lg p-2 ${evacuating ? 'bg-success/15 text-success' : 'bg-panelMuted text-slate-300'}`}>
          {evacuating ? <LottiePlaceholder name="lock-open" /> : isDoor ? <LockKeyhole className="h-5 w-5" aria-hidden="true" /> : <Lightbulb className="h-5 w-5" aria-hidden="true" />}
        </span>
        <div className="min-w-0 flex-1">
          {editing ? <input value={card.name} onChange={(event) => onChange({ ...card, name: event.target.value })} className="w-full rounded-lg border border-line bg-panel px-2 py-1 font-medium text-white focus:border-amber focus:outline-none" aria-label={t('itemName')} /> : <h4 className="font-medium text-white">{card.name}</h4>}
          <p className="mt-1 text-xs text-slate-400">{evacuating ? t('evacuation') : stateLabels[card.state] ? t(stateLabels[card.state]) : card.state}</p>
        </div>
      </div>
      {editing ? <button type="button" onClick={onRemove} className="rounded-lg p-2 text-red-300 hover:bg-danger/10" aria-label={t('removeItem').replace('{name}', card.name)}><Trash2 className="h-4 w-4" /></button> : evacuating && <DoorOpen className="h-5 w-5 text-success" aria-label={t('unlocked')} />}
    </div>
    {editing && <div className="mt-3 grid gap-2 sm:grid-cols-2"><label className="text-xs text-slate-400">{t('type')}<select value={card.type} onChange={(event) => onChange({ ...card, type: event.target.value as PropertyCard['type'] })} className="mt-1 w-full rounded-lg border border-line bg-panel px-2 py-2 text-sm text-white"><option value="SPACE">{t('space')}</option><option value="DOOR">{t('door')}</option></select></label><label className="text-xs text-slate-400">{t('deviceIds')}<input value={card.deviceIds.join(', ')} onChange={(event) => onChange({ ...card, deviceIds: event.target.value.split(',').map((value) => Number(value.trim())).filter((value) => Number.isSafeInteger(value) && value > 0) })} placeholder="15, 16" className="mt-1 w-full rounded-lg border border-line bg-panel px-2 py-2 text-sm text-white" /></label></div>}
    {card.battery !== undefined && <div className="mt-4 flex items-center justify-between text-xs text-slate-400"><span>{t('batteryLabel')}</span><span className={card.battery < 30 ? 'text-danger' : card.battery < 60 ? 'text-warning' : 'text-success'}>{card.battery}%</span></div>}
  </motion.article>
}

export function PropertySimulation() {
  const { t } = useI18n()
  const { data, isLoading, isError, refetch } = usePropertyLayout()
  const saveLayout = useSavePropertyLayout()
  const simulation = useTriggerSimulation()
  const { data: subscription } = useCurrentSubscription()
  const role = useAuthStore((state) => state.user?.role)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<PropertyLayout | null>(null)
  const [confirming, setConfirming] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [simulationRunning, setSimulationRunning] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [simulationTarget, setSimulationTarget] = useState<'PRIVATE_HOME' | 'COMMON_AREAS'>('PRIVATE_HOME')
  const [simulationResults, setSimulationResults] = useState<Array<{ device_id: number; success: boolean; error_message: string | null }>>([])
  const canSimulateCommonAreas = role === 'SYSTEM_ADMIN' || subscription?.features.includes('COMMON_AREA_SIMULATIONS') === true
  const audioContextRef = useRef<AudioContext | null>(null)
  const alarmIntervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (!simulationRunning) return
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          setSimulationRunning(false)
          stopAlarm()
          setShowSummary(true)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [simulationRunning])

  useEffect(() => {
    if (!canSimulateCommonAreas && simulationTarget === 'COMMON_AREAS') {
      setSimulationTarget('PRIVATE_HOME')
    }
  }, [canSimulateCommonAreas, simulationTarget])

  useEffect(() => () => {
    if (alarmIntervalRef.current !== null) {
      window.clearInterval(alarmIntervalRef.current)
      alarmIntervalRef.current = null
    }
  }, [])

  const layout = editing ? draft : data
  const startEditing = () => {
    setDraft(cloneLayout(data ?? emptyLayout(`${t('floor')} 1`)))
    setEditing(true)
  }
  const updateLevel = (levelId: string, name: string) => setDraft((current) => current ? { levels: current.levels.map((level) => level.id === levelId ? { ...level, name } : level) } : current)
  const updateLevelFloor = (levelId: string, floor: number) => setDraft((current) => current ? { levels: current.levels.map((level) => level.id === levelId ? { ...level, floor } : level) } : current)
  const addLevel = () => setDraft((current) => current ? { levels: [...current.levels, { id: `level-${Date.now()}`, floor: current.levels.length + 1, name: `${t('floor')} ${current.levels.length + 1}`, cards: [] }] } : current)
  const removeLevel = (levelId: string) => setDraft((current) => {
    if (!current || current.levels.length <= 1) return current
    if (!window.confirm(t('deleteFloorConfirm'))) return current
    return { levels: current.levels.filter((level) => level.id !== levelId).map((level, index) => ({ ...level, floor: index + 1 })) }
  })
  const moveLevel = (index: number, direction: -1 | 1) => setDraft((current) => {
    if (!current) return current
    const target = index + direction
    if (target < 0 || target >= current.levels.length) return current
    const levels = [...current.levels]
    const [moved] = levels.splice(index, 1)
    levels.splice(target, 0, moved)
    return { levels: levels.map((level, levelIndex) => ({ ...level, floor: levelIndex + 1 })) }
  })
  const addCard = (levelId: string) => setDraft((current) => current ? { levels: current.levels.map((level) => level.id === levelId ? { ...level, cards: [...level.cards, { id: `card-${Date.now()}`, type: 'SPACE', name: t('newSpace'), state: 'ONLINE', deviceIds: [] }] } : level) } : current)
  const updateCard = (levelId: string, card: PropertyCard) => setDraft((current) => current ? { levels: current.levels.map((level) => level.id === levelId ? { ...level, cards: level.cards.map((item) => item.id === card.id ? card : item) } : level) } : current)
  const removeCard = (levelId: string, cardId: string) => setDraft((current) => {
    if (!current || !window.confirm(t('deleteItemConfirm'))) return current
    return { levels: current.levels.map((level) => level.id === levelId ? { ...level, cards: level.cards.filter((card) => card.id !== cardId) } : level) }
  })
  const save = async () => {
    if (draft) {
      await saveLayout.mutateAsync(draft)
      setEditing(false)
    }
  }

  const startSimulation = async () => {
    if (!audioContextRef.current) audioContextRef.current = new AudioContext()
    await audioContextRef.current.resume()
    const response = await simulation.mutateAsync({ target: simulationTarget, type: 'MANUAL' })
    if (response.simulation_active) {
      setShowSummary(false)
      setSimulationResults(response.results ?? [])
      setSimulationRunning(true)
      setSecondsLeft(response.duration_seconds)
      startAlarm()
    }
  }

  const startAlarm = () => {
    stopAlarm()
    const context = audioContextRef.current
    if (!context) return
    const beep = () => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.frequency.value = 740
      gain.gain.setValueAtTime(0.0001, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.2)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + 0.2)
    }
    beep()
    alarmIntervalRef.current = window.setInterval(beep, 700)
  }

  const stopAlarm = () => {
    if (alarmIntervalRef.current !== null) {
      window.clearInterval(alarmIntervalRef.current)
      alarmIntervalRef.current = null
    }
  }

  if (isLoading) return <section className="h-64 animate-pulse rounded-2xl bg-panelMuted" aria-label={t('loadingHomeConfig')} />
  if (isError) return <section className="rounded-2xl border border-danger/40 bg-danger/10 p-6"><p className="text-sm text-red-200">{t('homeConfigLoadError')}</p><button type="button" onClick={() => refetch()} className="mt-3 rounded-lg bg-danger px-3 py-2 text-sm text-white">{t('retry')}</button></section>
  if (!layout) return <section className="rounded-2xl border border-line bg-panel p-6"><p className="text-sm text-slate-300">{t('noLayoutConfigured')}</p><p className="mt-1 text-sm text-slate-400">{t('createHomeStructure')}</p><button type="button" onClick={startEditing} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber px-4 py-2.5 text-sm font-semibold text-slate-950"><Plus className="h-4 w-4" />{t('createMyLayout')}</button></section>

  const evacuating = simulationRunning && secondsLeft > 0
  return <section id="simulation" className="space-y-4 rounded-[28px] border border-line bg-panel p-5" aria-labelledby="property-title">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs uppercase tracking-[0.22em] text-amber">{t('homeConfiguration')}</p><h2 id="property-title" className="mt-1 text-xl font-semibold text-white">{t('levelsAndDevices')}</h2></div>
      <div className="flex items-center gap-2">
        {evacuating && <span className="inline-flex items-center gap-2 rounded-full bg-danger/15 px-3 py-2 text-sm font-semibold text-red-200"><TimerReset className="h-4 w-4" />{secondsLeft}s</span>}
        {!editing && !evacuating && <label className="flex items-center gap-2 text-xs text-slate-400">{t('destination')}<select value={simulationTarget} onChange={(event) => setSimulationTarget(event.target.value as typeof simulationTarget)} className="rounded-lg border border-line bg-panel px-2 py-2 text-sm text-white"><option value="PRIVATE_HOME">{t('myHome')}</option>{canSimulateCommonAreas && <option value="COMMON_AREAS">{t('commonAreas')}</option>}</select></label>}
        {editing ? <><button type="button" onClick={() => setEditing(false)} className="rounded-xl border border-line p-2 text-slate-300" aria-label={t('cancelEditing')}><X className="h-4 w-4" /></button><button type="button" onClick={save} disabled={saveLayout.isPending} className="inline-flex items-center gap-2 rounded-xl bg-success px-3 py-2 text-sm font-semibold text-slate-950"><Save className="h-4 w-4" />{t('save')}</button></> : <button type="button" onClick={startEditing} className="inline-flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm text-slate-300 hover:bg-panelMuted"><Edit3 className="h-4 w-4" />{t('edit')}</button>}
      </div>
    </div>

    <div className="space-y-4">
      {layout.levels.map((level, index) => <div key={level.id} className="rounded-2xl border border-line bg-canvas p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {editing ? <div className="flex flex-wrap gap-2"><input value={level.name} onChange={(event) => updateLevel(level.id, event.target.value)} className="rounded-lg border border-line bg-panel px-3 py-2 font-semibold text-white focus:border-amber focus:outline-none" aria-label={`${t('name')} ${level.name}`} /><label className="flex items-center gap-2 text-xs text-slate-400">{t('floor')}<input type="number" min="1" value={level.floor} onChange={(event) => updateLevelFloor(level.id, Number(event.target.value))} className="w-20 rounded-lg border border-line bg-panel px-2 py-2 text-white focus:border-amber focus:outline-none" /></label></div> : <h3 className="font-semibold text-white">{level.name} <span className="text-sm font-normal text-slate-400">({t('floor').toLowerCase()} {level.floor})</span></h3>}
          {editing && <div className="flex items-center gap-1"><button type="button" onClick={() => moveLevel(index, -1)} disabled={index === 0} className="rounded p-2 text-slate-400 hover:bg-panelMuted disabled:opacity-30" aria-label={t('moveLevelUp')}><SquareArrowUp className="h-4 w-4" /></button><button type="button" onClick={() => moveLevel(index, 1)} disabled={index === layout.levels.length - 1} className="rounded p-2 text-slate-400 hover:bg-panelMuted disabled:opacity-30" aria-label={t('moveLevelDown')}><Minus className="h-4 w-4" /></button><button type="button" onClick={() => removeLevel(level.id)} disabled={layout.levels.length <= 1} className="rounded p-2 text-red-300 hover:bg-danger/10 disabled:opacity-30" aria-label={`${t('deleteFloor')} ${level.name}`}><Trash2 className="h-4 w-4" /></button></div>}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{level.cards.map((card) => <DeviceCard key={card.id} card={card} evacuating={evacuating} editing={editing} onChange={(nextCard) => updateCard(level.id, nextCard)} onRemove={() => removeCard(level.id, card.id)} />)}{editing && <button type="button" onClick={() => addCard(level.id)} className="flex min-h-24 items-center justify-center gap-2 rounded-xl border border-dashed border-line text-sm text-slate-400 hover:border-amber hover:text-amber"><Plus className="h-4 w-4" />{t('addItem')}</button>}</div>
      </div>)}
    </div>

    {editing && <button type="button" onClick={addLevel} className="inline-flex items-center gap-2 rounded-xl border border-dashed border-line px-3 py-2 text-sm text-slate-300 hover:border-amber hover:text-amber"><Plus className="h-4 w-4" />{t('addLevel')}</button>}
    {evacuating && <div className="flex items-center gap-3 rounded-xl border border-danger/40 bg-danger/15 p-4 text-sm text-red-100" role="alert"><AlarmClock className="h-5 w-5 text-danger" /><div><p className="font-semibold">{t('evacuationAlarmActive')}</p><p className="mt-1 text-red-100/80">{t('devicesSimulationMode')} <Volume2 className="inline h-4 w-4" aria-label={t('alarmSoundActive')} /></p></div></div>}
    {showSummary && !evacuating && <div className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 p-4 text-sm text-green-100"><Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-success" /><div><p className="font-semibold">{t('simulationComplete')}</p><p className="mt-1 text-green-100/80">{t('simulationFinishedIn30Seconds')} {simulationResults.filter((result) => result.success).length} {t('devicesResponded')}</p>{simulationResults.some((result) => !result.success) && <p className="mt-1 text-red-200">{t('someDevicesDidNotRespond')}</p>}</div></div>}
    {!editing && <button type="button" onClick={() => setConfirming(true)} disabled={evacuating || simulation.isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-danger px-4 py-3 font-semibold text-white hover:bg-danger/90 disabled:cursor-not-allowed disabled:opacity-50"><ShieldAlert className="h-5 w-5" />{evacuating ? t('simulationInProgress') : t('startSimulation')}</button>}

    {confirming && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4" role="dialog" aria-modal="true" aria-labelledby="simulation-dialog-title"><div className="w-full max-w-md rounded-2xl border border-line bg-panel p-6"><Sparkles className="h-7 w-7 text-amber" /><h3 id="simulation-dialog-title" className="mt-4 text-lg font-semibold text-white">{t('startSimulationQuestion')}</h3><p className="mt-2 text-sm text-slate-300">{t('simulationStartsFor30Seconds').replace('{target}', simulationTarget === 'PRIVATE_HOME' ? t('myHome').toLowerCase() : t('commonAreas').toLowerCase())}</p><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setConfirming(false)} className="rounded-xl border border-line px-4 py-2 text-sm text-slate-300">{t('cancel')}</button><button type="button" onClick={() => { setConfirming(false); void startSimulation() }} className="rounded-xl bg-danger px-4 py-2 text-sm font-semibold text-white">{t('confirmSimulation')}</button></div></div></div>}
  </section>
}
