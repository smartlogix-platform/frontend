<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useOrderStore } from '@/stores/order'

const route = useRoute()
const orderStore = useOrderStore()

onMounted(async () => {
  await orderStore.fetchOne(String(route.params.id))
})

const order = computed(() => orderStore.current)
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Order Details</h1>
        <p class="page-subtitle">Shipment summary, payment state, and line item breakdown.</p>
      </div>
      <div class="badge badge-warning">Sample Data</div>
    </div>

    <div v-if="order" class="grid-2">
      <div class="card">
        <h3 style="margin-bottom: 1rem">{{ order.order_number }}</h3>
        <div style="display: grid; gap: 0.75rem">
          <div><strong>Status:</strong> <span class="badge badge-info">{{ order.status }}</span></div>
          <div><strong>Payment:</strong> {{ order.payment_status }}</div>
          <div><strong>Created:</strong> {{ new Date(order.created_at).toLocaleString() }}</div>
          <div><strong>Total:</strong> {{ order.currency }} {{ Number(order.total_amount).toLocaleString() }}</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom: 1rem">Items</h3>
        <div style="display: flex; flex-direction: column; gap: 0.75rem">
          <div v-for="item in order.items ?? []" :key="item.sku" class="card" style="background: var(--bg-secondary)">
            <div style="display: flex; justify-content: space-between; gap: 1rem">
              <div>
                <div style="font-weight: 600">{{ item.productName }}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted)">{{ item.sku }}</div>
              </div>
              <div style="text-align: right">
                <div>Qty: {{ item.quantity }}</div>
                <div>{{ order.currency }} {{ Number(item.lineTotal).toLocaleString() }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
