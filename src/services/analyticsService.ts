import http from './http'

export type ResponseMetrics = {
  avgResponseMs: number
  p95ResponseMs: number
  complianceRateUnder5s: number
}

export type ResponseMetricsFilters = {
  buildingId?: number
  userId?: string
  from?: string
  to?: string
}

export async function getResponseMetrics(filters: ResponseMetricsFilters) {
  const { data } = await http.get<ResponseMetrics>('/api/v1/analytics/response-metrics', {
    params: filters,
  })
  return data
}
