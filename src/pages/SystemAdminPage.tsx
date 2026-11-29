import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Building2, LayoutDashboard, Plus, Trash2, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'

import { useI18n } from '../i18n/I18nProvider'
import { deviceService } from '../services/deviceService'
import { adminService, type LayoutSetup } from '../services/adminService'

type LayoutRoomDraft = {
  key: string
  id?: number
  name: string
  type: 'DOOR' | 'SPACE'
  deviceIds: number[]
}

type LayoutLevelDraft = {
  key: string
  id?: number
  floor: number
  name: string
  rooms: LayoutRoomDraft[]
}

let nextDraftKey = 0
const createDraftKey = () => `layout-draft-${++nextDraftKey}`

function createEmptyLayout(floorName: string): LayoutLevelDraft[] {
  return [{ key: createDraftKey(), floor: 1, name: floorName, rooms: [{ key: createDraftKey(), name: '', type: 'SPACE', deviceIds: [] }] }]
}

function createLayoutDraft(layout: LayoutSetup, floorName: string): LayoutLevelDraft[] {
  if (layout.levels.length === 0) return createEmptyLayout(floorName)
  return layout.levels.map((level) => ({
    key: createDraftKey(),
    id: level.id,
    floor: level.floor,
    name: level.name,
    rooms: level.rooms.map((room) => ({ key: createDraftKey(), id: room.id, name: room.name, type: room.type, deviceIds: room.deviceIds })),
  }))
}

export function SystemAdminPage() {
  const queryClient = useQueryClient()
  const { locale, t } = useI18n()
  const defaultFloorName = useRef(`${t('floor')} 1`)
  const isEnglish = locale === 'en'
  const { data: buildings = [] } = useQuery({ queryKey: ['admin', 'buildings'], queryFn: adminService.listBuildings })
  const { data: users = [] } = useQuery({ queryKey: ['admin', 'users'], queryFn: adminService.listUsers })
  const layoutQuery = useQuery({ queryKey: ['admin', 'property-layout'], queryFn: adminService.getLayout })
  const devicesQuery = useQuery({ queryKey: ['admin', 'devices'], queryFn: deviceService.list })
  const [building, setBuilding] = useState({ name: '', address: '', district: '', city: '', totalFloors: '1' })
  const [unit, setUnit] = useState({ buildingId: '', unit: '', residentId: '' })
  const [layoutDraft, setLayoutDraft] = useState<LayoutLevelDraft[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [isSavingLayout, setIsSavingLayout] = useState(false)

  useEffect(() => {
    if (layoutQuery.data === undefined) return
    setLayoutDraft(layoutQuery.data ? createLayoutDraft(layoutQuery.data, defaultFloorName.current) : createEmptyLayout(defaultFloorName.current))
  }, [layoutQuery.data])

  const createBuilding = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await adminService.createBuilding({ ...building, totalFloors: Number(building.totalFloors) })
      await queryClient.invalidateQueries({ queryKey: ['admin', 'buildings'] })
      setBuilding({ name: '', address: '', district: '', city: '', totalFloors: '1' })
      toast.success(isEnglish ? 'Building created' : 'Edificio creado')
    } catch (error) {
      console.error(error)
      toast.error(isEnglish ? 'The building could not be created' : 'No se pudo crear el edificio')
    } finally {
      setIsSaving(false)
    }
  }

  const createUnit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await adminService.createUnit({ buildingId: Number(unit.buildingId), unit: unit.unit, residentId: Number(unit.residentId), deviceIds: [] })
      setUnit({ buildingId: '', unit: '', residentId: '' })
      toast.success(isEnglish ? 'Unit created' : 'Unidad creada')
    } catch (error) {
      console.error(error)
      toast.error(isEnglish ? 'The unit could not be created' : 'No se pudo crear la unidad')
    } finally {
      setIsSaving(false)
    }
  }

  const saveLayout = async (event: React.FormEvent) => {
    event.preventDefault()
    const floorNumbers = layoutDraft.map((level) => level.floor)
    if (new Set(floorNumbers).size !== floorNumbers.length) {
      toast.error(t('systemAdminDuplicateFloor'))
      return
    }

    const deviceIds = layoutDraft.flatMap((level) => level.rooms.flatMap((room) => room.deviceIds))
    if (new Set(deviceIds).size !== deviceIds.length) {
      toast.error(t('systemAdminDuplicateDevice'))
      return
    }

    const payload: LayoutSetup = {
      levels: layoutDraft.map((level) => ({
        ...(level.id !== undefined ? { id: level.id } : {}),
        floor: level.floor,
        name: level.name,
        rooms: level.rooms.map((room) => ({
          ...(room.id !== undefined ? { id: room.id } : {}),
          name: room.name,
          type: room.type,
          deviceIds: room.deviceIds,
        })),
      })),
    }
    setIsSavingLayout(true)
    try {
      await adminService.saveLayout(payload)
      await queryClient.invalidateQueries({ queryKey: ['admin', 'property-layout'] })
      toast.success(t('systemAdminLayoutSaved'))
    } catch (error) {
      console.error(error)
      toast.error(error instanceof Error ? error.message : t('systemAdminLayoutSaveError'))
    } finally {
      setIsSavingLayout(false)
    }
  }

  const addFloor = () => setLayoutDraft((current) => {
    const nextFloor = Math.max(0, ...current.map((level) => level.floor)) + 1
    return [...current, { key: createDraftKey(), floor: nextFloor, name: `${t('floor')} ${nextFloor}`, rooms: [] }]
  })

  const addRoom = (levelKey: string) => setLayoutDraft((current) => current.map((level) => level.key === levelKey
    ? { ...level, rooms: [...level.rooms, { key: createDraftKey(), name: '', type: 'SPACE', deviceIds: [] }] }
    : level))

  const availableDevices = (devicesQuery.data ?? []).flatMap((device) => {
    const id = Number(device.id)
    return Number.isSafeInteger(id) && id > 0 ? [{ id, label: `${device.alias} (${device.deviceCode})` }] : []
  })

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div><p className="text-xs uppercase tracking-[0.22em] text-amber">SYSTEM_ADMIN</p><h1 className="mt-2 text-2xl font-semibold text-white">{isEnglish ? 'Initial setup' : 'Configuración inicial'}</h1><p className="mt-2 text-sm text-slate-400">{isEnglish ? 'Create resources needed by accounts and subscriptions.' : 'Crea los recursos que necesitan las cuentas y sus suscripciones.'}</p></div>
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={createBuilding} className="space-y-3 rounded-2xl border border-line bg-panel p-5">
          <h2 className="flex items-center gap-2 font-semibold text-white"><Building2 className="h-5 w-5 text-amber" />{isEnglish ? 'Create building' : 'Crear edificio'}</h2>
          {(['name', 'address', 'district', 'city'] as const).map((field) => <input key={field} required={field === 'name' || field === 'address'} value={building[field]} onChange={(event) => setBuilding({ ...building, [field]: event.target.value })} placeholder={field === 'name' ? (isEnglish ? 'Name' : 'Nombre') : field === 'address' ? (isEnglish ? 'Address' : 'Dirección') : field === 'district' ? (isEnglish ? 'District' : 'Distrito') : isEnglish ? 'City' : 'Ciudad'} className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-white outline-none focus:border-amber" />)}
          <input required type="number" min="1" value={building.totalFloors} onChange={(event) => setBuilding({ ...building, totalFloors: event.target.value })} placeholder={isEnglish ? 'Floors' : 'Pisos'} className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-white outline-none focus:border-amber" />
          <button disabled={isSaving} className="inline-flex items-center gap-2 rounded-xl bg-amber px-4 py-2.5 font-semibold text-slate-950 disabled:opacity-50"><Plus className="h-4 w-4" />{isEnglish ? 'Create building' : 'Crear edificio'}</button>
        </form>

        <form onSubmit={createUnit} className="space-y-3 rounded-2xl border border-line bg-panel p-5">
          <h2 className="flex items-center gap-2 font-semibold text-white"><Users className="h-5 w-5 text-amber" />{isEnglish ? 'Create unit' : 'Crear unidad'}</h2>
          <select required value={unit.buildingId} onChange={(event) => setUnit({ ...unit, buildingId: event.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-white"><option value="">{isEnglish ? 'Select building' : 'Selecciona edificio'}</option>{buildings.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
          <input required value={unit.unit} onChange={(event) => setUnit({ ...unit, unit: event.target.value })} placeholder={isEnglish ? 'Unit number or code' : 'Número o código de unidad'} className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-white outline-none focus:border-amber" />
          <select required value={unit.residentId} onChange={(event) => setUnit({ ...unit, residentId: event.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-white"><option value="">{isEnglish ? 'Select resident' : 'Selecciona residente'}</option>{users.filter((item) => item.role !== 'SYSTEM_ADMIN').map((item) => <option key={item.id} value={item.id}>{item.fullName} · {item.email}</option>)}</select>
          <button disabled={isSaving} className="inline-flex items-center gap-2 rounded-xl bg-amber px-4 py-2.5 font-semibold text-slate-950 disabled:opacity-50"><Plus className="h-4 w-4" />{isEnglish ? 'Create unit' : 'Crear unidad'}</button>
        </form>
      </div>

      <section className="space-y-4 rounded-2xl border border-line bg-panel p-5">
        <div>
          <h2 className="flex items-center gap-2 font-semibold text-white"><LayoutDashboard className="h-5 w-5 text-amber" />{isEnglish ? 'Create or update layout' : 'Crear o actualizar layout'}</h2>
          <p className="mt-2 text-sm text-slate-400">{t('systemAdminLayoutDescription')}</p>
        </div>
        {layoutQuery.isLoading ? (
          <p className="text-sm text-slate-400">{t('systemAdminLayoutLoading')}</p>
        ) : layoutQuery.isError ? (
          <div className="flex flex-wrap items-center justify-between gap-3" role="alert">
            <p className="text-sm text-red-300">{t('systemAdminLayoutLoadError')}</p>
            <button type="button" onClick={() => void layoutQuery.refetch()} className="rounded-lg border border-line px-3 py-2 text-sm text-slate-300">{t('retry')}</button>
          </div>
        ) : (
          <form onSubmit={saveLayout} className="space-y-4">
            {layoutDraft.map((level) => (
              <fieldset key={level.key} className="space-y-3 rounded-xl border border-line bg-canvas p-4">
                <legend className="sr-only">{level.name || t('floor')}</legend>
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_140px_auto]">
                  <label className="text-xs text-slate-400">{t('systemAdminFloorName')}
                    <input required maxLength={80} value={level.name} onChange={(event) => setLayoutDraft((current) => current.map((item) => item.key === level.key ? { ...item, name: event.target.value } : item))} className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-white" />
                  </label>
                  <label className="text-xs text-slate-400">{t('systemAdminFloorNumber')}
                    <input required type="number" min="1" step="1" value={level.floor} onChange={(event) => setLayoutDraft((current) => current.map((item) => item.key === level.key ? { ...item, floor: Number(event.target.value) } : item))} className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-white" />
                  </label>
                  <button type="button" disabled={layoutDraft.length <= 1} onClick={() => setLayoutDraft((current) => current.filter((item) => item.key !== level.key))} aria-label={`${t('systemAdminRemoveFloor')} ${level.name}`} className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-red-300 disabled:opacity-40"><Trash2 className="h-4 w-4" />{t('systemAdminRemoveFloor')}</button>
                </div>
                <div className="space-y-3">
                  {level.rooms.map((room) => (
                    <div key={room.key} className="grid gap-3 rounded-lg border border-line/70 p-3 sm:grid-cols-2">
                      <label className="text-xs text-slate-400">{t('systemAdminRoomName')}
                        <input required maxLength={120} value={room.name} onChange={(event) => setLayoutDraft((current) => current.map((item) => item.key === level.key ? { ...item, rooms: item.rooms.map((entry) => entry.key === room.key ? { ...entry, name: event.target.value } : entry) } : item))} className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-white" />
                      </label>
                      <label className="text-xs text-slate-400">{t('systemAdminRoomType')}
                        <select value={room.type} onChange={(event) => setLayoutDraft((current) => current.map((item) => item.key === level.key ? { ...item, rooms: item.rooms.map((entry) => entry.key === room.key ? { ...entry, type: event.target.value as LayoutRoomDraft['type'] } : entry) } : item))} className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-white">
                          <option value="SPACE">{t('space')}</option>
                          <option value="DOOR">{t('door')}</option>
                        </select>
                      </label>
                      <div className="sm:col-span-2">
                        <p className="mb-2 text-xs text-slate-400">{t('systemAdminAssignedDevices')}</p>
                        {devicesQuery.isError ? (
                          <p className="text-xs text-red-300" role="alert">{t('systemAdminDevicesLoadError')}</p>
                        ) : availableDevices.length === 0 ? (
                          <p className="text-xs text-slate-500">{t('systemAdminNoDevices')}</p>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {availableDevices.map((device) => {
                              const assignedElsewhere = layoutDraft.some((item) => item.rooms.some((entry) => entry.key !== room.key && entry.deviceIds.includes(device.id)))
                              return <label key={device.id} className={`inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs text-slate-300 ${assignedElsewhere ? 'opacity-40' : ''}`}>
                                <input type="checkbox" checked={room.deviceIds.includes(device.id)} disabled={assignedElsewhere} onChange={(event) => setLayoutDraft((current) => current.map((item) => item.key === level.key ? { ...item, rooms: item.rooms.map((entry) => entry.key === room.key ? { ...entry, deviceIds: event.target.checked ? [...entry.deviceIds, device.id] : entry.deviceIds.filter((id) => id !== device.id) } : entry) } : item))} />
                                {device.label}
                              </label>
                            })}
                          </div>
                        )}
                      </div>
                      <button type="button" onClick={() => setLayoutDraft((current) => current.map((item) => item.key === level.key ? { ...item, rooms: item.rooms.filter((entry) => entry.key !== room.key) } : item))} className="inline-flex items-center gap-2 justify-self-start rounded-lg px-2 py-1 text-xs text-red-300 hover:bg-danger/10"><Trash2 className="h-3.5 w-3.5" />{t('systemAdminRemoveRoom')}</button>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => addRoom(level.key)} className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 text-sm text-slate-300 hover:border-amber"><Plus className="h-4 w-4" />{t('systemAdminAddRoom')}</button>
              </fieldset>
            ))}
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={addFloor} className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-slate-200"><Plus className="h-4 w-4" />{t('systemAdminAddFloor')}</button>
              <button disabled={isSavingLayout || layoutQuery.isLoading} className="rounded-xl bg-amber px-4 py-2.5 font-semibold text-slate-950 disabled:opacity-50">{isSavingLayout ? t('systemAdminSavingLayout') : isEnglish ? 'Save layout' : 'Guardar layout'}</button>
            </div>
          </form>
        )}
      </section>
    </div>
  )
}
