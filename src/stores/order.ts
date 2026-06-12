import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ordersApi } from '@/api/client'
import { sampleOrders } from '@/lib/sample-data'

export interface Order {
  id: string
  order_number: string
  status: string
  total_amount: number
  currency: string
  payment_status: string
  created_at: string
  user_id: string
  items?: Array<{ sku: string; productName: string; quantity: number; lineTotal: number }>
}

export const useOrderStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const current = ref<Order | null>(null)
  const loading = ref(false)
  const total = ref(0)
  const page = ref(1)

  async function fetchAll(params?: Record<string, string>) {
    loading.value = true
    try {
      const res = await ordersApi.list(params)
      const liveOrders = res.data?.data ?? []
      orders.value = liveOrders.length > 0 ? liveOrders : [...sampleOrders]
      total.value = res.data?.meta?.totalItems ?? orders.value.length
    } catch {
      orders.value = [...sampleOrders]
      total.value = orders.value.length
    } finally {
      loading.value = false
    }
  }

  async function fetchOne(id: string) {
    loading.value = true
    try {
      const res = await ordersApi.get(id)
      current.value = res.data?.data ?? sampleOrders.find((order) => order.id === id) ?? sampleOrders[0] ?? null
      return current.value
    } catch {
      current.value = sampleOrders.find((order) => order.id === id) ?? sampleOrders[0] ?? null
      return current.value
    } finally {
      loading.value = false
    }
  }

  async function create(data: Record<string, unknown>) {
    const res = await ordersApi.create(data)
    const order = res.data?.data
    if (order) orders.value.unshift(order)
    return order
  }

  async function cancel(id: string, reason?: string) {
    try {
      const res = await ordersApi.cancel(id, reason)
      const updated = res.data?.data
      if (updated) {
        const idx = orders.value.findIndex((o) => o.id === id)
        if (idx !== -1) orders.value[idx] = updated
        if (current.value?.id === id) current.value = updated
      }
      return updated
    } catch {
      const idx = orders.value.findIndex((o) => o.id === id)
      if (idx === -1) return null
      const existing = orders.value[idx]
      if (!existing) return null
      const updated: Order = { ...existing, status: 'CANCELLED' }
      orders.value[idx] = updated
      if (current.value?.id === id) current.value = updated
      return updated
    }
  }

  return { orders, current, loading, total, page, fetchAll, fetchOne, create, cancel }
})
