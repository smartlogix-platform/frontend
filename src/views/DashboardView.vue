<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useAnalyticsStore } from '@/stores/analytics'
import { useOrderStore } from '@/stores/order'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const auth = useAuthStore()
const analytics = useAnalyticsStore()
const orderStore = useOrderStore()

onMounted(async () => {
  await Promise.all([analytics.fetchKpis({ period: 'daily' }), orderStore.fetchAll({ limit: '5' })])
})

const chartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Deliveries',
      data: [65, 59, 80, 81, 56, 55, 40],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9fc4' } },
    x: { grid: { display: false }, ticks: { color: '#8b9fc4' } },
  },
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Welcome, {{ auth.activeUser.email.split('@')[0] }}</h1>
        <p class="page-subtitle">
          {{ auth.isPreviewMode ? 'You are viewing the SmartLogix UI in guest preview mode.' : "Here's what's happening in your logistics network today." }}
        </p>
      </div>
      <div class="header-actions">
        <router-link to="/orders" class="btn btn-primary">View Orders</router-link>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom: 1.5rem">
      <div class="card stat-card blue">
        <div class="stat-label">Total Orders (Today)</div>
        <div class="stat-value">{{ analytics.kpis[0]?.orders.total ?? '1,284' }}</div>
        <div class="stat-change up">12% from yesterday</div>
      </div>

      <div class="card stat-card green">
        <div class="stat-label">On-Time Delivery Rate</div>
        <div class="stat-value">{{ analytics.kpis[0]?.orders.deliveryRate ?? '98.5' }}%</div>
        <div class="stat-change up">0.5% from last week</div>
      </div>

      <div class="card stat-card yellow">
        <div class="stat-label">Active Drivers</div>
        <div class="stat-value">{{ analytics.kpis[0]?.drivers.activeCount ?? '42' }}</div>
        <div class="stat-change">8 currently on route</div>
      </div>

      <div class="card stat-card purple">
        <div class="stat-label">Preview Status</div>
        <div class="stat-value gradient-text">{{ auth.isPreviewMode ? 'Demo Data' : 'Live Data' }}</div>
        <div class="stat-change">Frontend remains fully browsable without login</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card" style="display: flex; flex-direction: column">
        <h3 style="margin-bottom: 1rem">Delivery Volume</h3>
        <div style="flex: 1; min-height: 250px; position: relative">
          <Line :data="chartData" :options="chartOptions" />
        </div>
      </div>

      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem">
          <h3>Recent Orders</h3>
          <router-link to="/orders" class="btn btn-sm btn-secondary">View All</router-link>
        </div>

        <div v-if="orderStore.loading" style="text-align: center; padding: 2rem">
          <div class="spinner" style="margin: 0 auto"></div>
        </div>

        <div v-else class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orderStore.orders.slice(0, 5)" :key="order.id">
                <td style="font-family: 'JetBrains Mono', monospace; font-size: 0.8rem">
                  <router-link :to="`/orders/${order.id}`" style="color: var(--accent-primary); text-decoration: none">
                    {{ order.order_number }}
                  </router-link>
                </td>
                <td>
                  <span class="badge" :class="{
                    'badge-warning': order.status === 'PENDING',
                    'badge-info': order.status === 'PROCESSING' || order.status === 'SHIPPED',
                    'badge-success': order.status === 'DELIVERED',
                    'badge-danger': order.status === 'CANCELLED',
                  }">
                    {{ order.status }}
                  </span>
                </td>
                <td style="font-weight: 500">{{ order.currency }} {{ Number(order.total_amount).toLocaleString() }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
