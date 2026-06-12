import { defineStore } from 'pinia'
import { ref } from 'vue'
import { analyticsApi } from '@/api/client'
import { sampleKpis, sampleReports } from '@/lib/sample-data'

export interface KpiSnapshot {
  _id: string
  period: string
  date: string
  scope: string
  orders: {
    total: number
    delivered: number
    cancelled: number
    deliveryRate: number
    totalRevenuePKR: number
    avgValuePKR: number
  }
  deliveries: { avgMinutes: number; onTimeRate: number }
  drivers: { activeCount: number; avgUtilization: number }
  vehicles: { activeCount: number; totalDistanceKm: number }
  computedAt: string
}

export const useAnalyticsStore = defineStore('analytics', () => {
  const kpis = ref<KpiSnapshot[]>([])
  const reports = ref<Record<string, unknown>[]>([])
  const loading = ref(false)

  async function fetchKpis(params?: Record<string, string>) {
    loading.value = true
    try {
      const res = await analyticsApi.kpis(params)
      const liveKpis = res.data?.data ?? []
      kpis.value = liveKpis.length > 0 ? liveKpis : [...sampleKpis]
    } catch {
      kpis.value = [...sampleKpis]
    } finally {
      loading.value = false
    }
  }

  async function fetchReports() {
    try {
      const res = await analyticsApi.reports()
      const liveReports = res.data?.data ?? []
      reports.value = liveReports.length > 0 ? liveReports : [...sampleReports]
    } catch {
      reports.value = [...sampleReports]
    }
  }

  async function requestReport(data: Record<string, unknown>) {
    try {
      await analyticsApi.requestReport(data)
      await fetchReports()
    } catch {
      reports.value = [{ ...data, _id: `preview-${Date.now()}`, status: 'QUEUED' }, ...reports.value]
    }
  }

  return { kpis, reports, loading, fetchKpis, fetchReports, requestReport }
})
