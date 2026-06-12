<script setup lang="ts">
import { onMounted } from 'vue'
import { useOrderStore } from '@/stores/order'
import { useUiStore } from '@/stores/ui'

const orderStore = useOrderStore()
const ui = useUiStore()

onMounted(async () => {
  await orderStore.fetchAll()
})

const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case 'PENDING':
      return 'badge-warning'
    case 'CONFIRMED':
      return 'badge-primary'
    case 'PROCESSING':
      return 'badge-info'
    case 'SHIPPED':
      return 'badge-info'
    case 'DELIVERED':
      return 'badge-success'
    case 'CANCELLED':
      return 'badge-danger'
    default:
      return 'badge-neutral'
  }
}

const cancelOrder = async (id: string) => {
  if (confirm('Are you sure you want to cancel this order?')) {
    try {
      await orderStore.cancel(id)
      ui.success('Order cancelled successfully')
    } catch (e: any) {
      ui.error(e.response?.data?.error?.message || 'Failed to cancel order')
    }
  }
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Orders</h1>
        <p class="page-subtitle">Manage customer orders and track their fulfillment status.</p>
      </div>
      <!-- Stub new order creation button -->
      <button class="btn btn-primary">Create Order</button>
    </div>

    <div class="card">
      <div v-if="orderStore.loading" style="padding: 3rem; text-align: center">
        <div class="spinner" style="margin: 0 auto"></div>
      </div>

      <div v-else-if="orderStore.orders.length === 0" class="empty-state">
        <div class="empty-state-icon">📦</div>
        <div class="empty-state-text">No orders found. Create a new order to get started.</div>
      </div>

      <div v-else class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order Number</th>
              <th>Date</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Total</th>
              <th style="text-align: right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orderStore.orders" :key="order.id">
              <td style="font-family: 'JetBrains Mono', monospace">
                <router-link
                  :to="`/orders/${order.id}`"
                  style="color: var(--text-primary); text-decoration: none"
                >
                  {{ order.order_number }}
                </router-link>
              </td>
              <td>{{ new Date(order.created_at).toLocaleDateString() }}</td>
              <td>
                <span class="badge" :class="getStatusBadgeClass(order.status)">
                  {{ order.status }}
                </span>
              </td>
              <td>
                <span
                  class="badge"
                  :class="order.payment_status === 'PAID' ? 'badge-success' : 'badge-neutral'"
                >
                  {{ order.payment_status }}
                </span>
              </td>
              <td style="font-weight: 600">
                {{ order.currency }} {{ Number(order.total_amount).toLocaleString() }}
              </td>
              <td style="text-align: right">
                <div style="display: flex; gap: 0.5rem; justify-content: flex-end">
                  <router-link :to="`/orders/${order.id}`" class="btn btn-sm btn-secondary"
                    >View</router-link
                  >
                  <button
                    v-if="['PENDING', 'CONFIRMED'].includes(order.status)"
                    @click="cancelOrder(order.id)"
                    class="btn btn-sm btn-danger"
                  >
                    Cancel
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Stub Pagination -->
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1.5rem;
          border-top: 1px solid var(--border);
          padding-top: 1rem;
        "
      >
        <div style="font-size: 0.85rem; color: var(--text-muted)">
          Showing {{ orderStore.orders.length }} of {{ orderStore.total }} orders
        </div>
        <div style="display: flex; gap: 0.5rem">
          <button class="btn btn-sm btn-secondary" :disabled="orderStore.page === 1">
            Previous
          </button>
          <button class="btn btn-sm btn-secondary" disabled>Next</button>
        </div>
      </div>
    </div>
  </div>
</template>
