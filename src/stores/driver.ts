import { defineStore } from 'pinia'
import { ref } from 'vue'
import { driversApi } from '@/api/client'
import { sampleDriverAssignments, sampleDriverLicenses, sampleDrivers } from '@/lib/sample-data'

export interface Driver {
  id: number
  uuid: string
  employee_code: string
  full_name: string
  email: string
  phone: string
  status: string
  city: string
  rating: string
  total_deliveries: number
  hire_date: string
  created_at: string
}

export const useDriverStore = defineStore('drivers', () => {
  const drivers = ref<Driver[]>([])
  const current = ref<Driver | null>(null)
  const loading = ref(false)

  async function fetchAll() {
    loading.value = true
    try {
      const res = await driversApi.list()
      const liveDrivers = res.data?.data ?? []
      drivers.value = liveDrivers.length > 0 ? liveDrivers : [...sampleDrivers]
    } catch {
      drivers.value = [...sampleDrivers]
    } finally {
      loading.value = false
    }
  }

  async function fetchOne(id: string) {
    loading.value = true
    try {
      const res = await driversApi.get(id)
      current.value =
        res.data?.data ??
        sampleDrivers.find((driver) => String(driver.id) === id || driver.uuid === id) ??
        sampleDrivers[0] ??
        null
      return current.value
    } catch {
      current.value =
        sampleDrivers.find((driver) => String(driver.id) === id || driver.uuid === id) ??
        sampleDrivers[0] ??
        null
      return current.value
    } finally {
      loading.value = false
    }
  }

  async function create(data: Record<string, unknown>) {
    const res = await driversApi.create(data)
    const driver = res.data?.data
    if (driver) drivers.value.unshift(driver)
    return driver
  }

  async function fetchAssignments(id: string) {
    try {
      const res = await driversApi.assignments(id)
      return res.data?.data ?? sampleDriverAssignments[id] ?? []
    } catch {
      return sampleDriverAssignments[id] ?? []
    }
  }

  async function fetchLicenses(id: string) {
    try {
      const res = await driversApi.licenses(id)
      return res.data?.data ?? sampleDriverLicenses[id] ?? []
    } catch {
      return sampleDriverLicenses[id] ?? []
    }
  }

  return { drivers, current, loading, fetchAll, fetchOne, create, fetchAssignments, fetchLicenses }
})
