<script setup lang="ts">
import { onMounted } from 'vue'
import { useDriverStore } from '@/stores/driver'

const driverStore = useDriverStore()

onMounted(async () => {
  await driverStore.fetchAll()
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Drivers Management</h1>
        <p class="page-subtitle">Browse fleet operators, availability, and delivery performance.</p>
      </div>
      <div class="badge badge-warning">Sample Data</div>
    </div>

    <div class="card">
      <div v-if="driverStore.loading" style="padding: 3rem; text-align: center">
        <div class="spinner" style="margin: 0 auto"></div>
      </div>

      <div v-else class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>City</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Deliveries</th>
              <th style="text-align: right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="driver in driverStore.drivers" :key="driver.uuid">
              <td style="font-family: 'JetBrains Mono', monospace">{{ driver.employee_code }}</td>
              <td>{{ driver.full_name }}</td>
              <td>{{ driver.city }}</td>
              <td><span class="badge badge-info">{{ driver.status }}</span></td>
              <td>{{ driver.rating }}</td>
              <td>{{ driver.total_deliveries }}</td>
              <td style="text-align: right">
                <router-link :to="`/drivers/${driver.id}`" class="btn btn-sm btn-secondary">View</router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
