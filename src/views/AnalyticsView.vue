<script setup lang="ts">
import { onMounted } from 'vue'
import { useAnalyticsStore } from '@/stores/analytics'

const analytics = useAnalyticsStore()

onMounted(async () => {
  await Promise.all([analytics.fetchKpis({ period: 'daily' }), analytics.fetchReports()])
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Analytics & Reports</h1>
        <p class="page-subtitle">Preview platform KPIs, operational trends, and generated reports.</p>
      </div>
      <div class="badge badge-warning">Sample Data</div>
    </div>

    <div class="grid-4" style="margin-bottom: 1.5rem" v-if="analytics.kpis[0]">
      <div class="card stat-card blue">
        <div class="stat-label">Orders</div>
        <div class="stat-value">{{ analytics.kpis[0].orders.total }}</div>
      </div>
      <div class="card stat-card green">
        <div class="stat-label">Delivery Rate</div>
        <div class="stat-value">{{ analytics.kpis[0].orders.deliveryRate.toFixed(1) }}%</div>
      </div>
      <div class="card stat-card yellow">
        <div class="stat-label">Avg Delivery Time</div>
        <div class="stat-value">{{ analytics.kpis[0].deliveries.avgMinutes }}m</div>
      </div>
      <div class="card stat-card purple">
        <div class="stat-label">Revenue</div>
        <div class="stat-value">PKR {{ analytics.kpis[0].orders.totalRevenuePKR.toLocaleString() }}</div>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom: 1rem">Recent Reports</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Report Type</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="report in analytics.reports" :key="String(report._id)">
              <td>{{ report.reportType }}</td>
              <td><span class="badge badge-info">{{ report.status }}</span></td>
              <td>{{ report.createdAt ? new Date(String(report.createdAt)).toLocaleString() : '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
