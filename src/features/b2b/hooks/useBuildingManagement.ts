import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { bulkRegisterDevices, bulkRegisterDevicesCsv, getBuildingDashboard, getBuildings, getBuildingUnits, listScheduledDrills, scheduleDrill, triggerAllAlarms, type BulkRegisterRequest } from '../api/buildingApi'

export function useBuildingDashboard(buildingId: number, tower?: string, floor?: string) {
  return useQuery({
    queryKey: ['b2b', 'building-dashboard', buildingId, tower ?? '', floor ?? ''],
    queryFn: () => getBuildingDashboard(buildingId, tower, floor),
    enabled: buildingId > 0,
  })
}

export function useBuildings() {
  return useQuery({ queryKey: ['b2b', 'buildings'], queryFn: getBuildings })
}

export function useBuildingUnits() {
  return useQuery({ queryKey: ['b2b', 'units'], queryFn: getBuildingUnits })
}

export function useTriggerAllAlarms() {
  return useMutation({ mutationFn: (buildingId: number) => triggerAllAlarms(buildingId) })
}

export function useBulkRegisterDevices() {
  return useMutation({ mutationFn: (request: BulkRegisterRequest) => bulkRegisterDevices(request) })
}

export function useBulkRegisterDevicesCsv() {
  return useMutation({ mutationFn: ({ buildingId, file }: { buildingId: number; file: File }) => bulkRegisterDevicesCsv(buildingId, file) })
}

export function useScheduledDrills(buildingId: number) {
  return useQuery({
    queryKey: ['simulations', 'schedule', buildingId],
    queryFn: () => listScheduledDrills(buildingId),
    enabled: buildingId > 0,
  })
}

export function useScheduleDrill() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: scheduleDrill,
    onSuccess: (_data, request) =>
      queryClient.invalidateQueries({ queryKey: ['simulations', 'schedule', request.buildingId] }),
  })
}