<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useDriverStore } from '@/stores/driver'

const route = useRoute()
const driverStore = useDriverStore()
const assignments = ref<Array<Record<string, unknown>>>([])
const licenses = ref<Array<Record<string, unknown>>>([])

onMounted(async () => {
  const id = String(route.params.id)
  await driverStore.fetchOne(id)
  assignments.value = await driverStore.fetchAssignments(id)
  licenses.value = await driverStore.fetchLicenses(id)
})

const driver = computed(() => driverStore.current)
</script>

<template>
  <div v-if="driver">
    <div class="page-header">
      <div>
        <h1 class="page-title">{{ driver.full_name }}</h1>
        <p class="page-subtitle">Driver profile preview with route and license details.</p>
      </div>
      <div class="badge badge-warning">Sample Data</div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-bottom: 1rem">Profile</h3>
        <div style="display: grid; gap: 0.75rem">
          <div><strong>Employee Code:</strong> {{ driver.employee_code }}</div>
          <div><strong>Email:</strong> {{ driver.email }}</div>
          <div><strong>Phone:</strong> {{ driver.phone }}</div>
          <div><strong>City:</strong> {{ driver.city }}</div>
          <div><strong>Status:</strong> {{ driver.status }}</div>
          <div><strong>Rating:</strong> {{ driver.rating }}</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom: 1rem">Licenses</h3>
        <div style="display: flex; flex-direction: column; gap: 0.75rem">
          <div v-for="license in licenses" :key="String(license.id)" class="card" style="background: var(--bg-secondary)">
            <div><strong>{{ license.license_type }}</strong> - {{ license.license_number }}</div>
            <div style="font-size: 0.85rem; color: var(--text-secondary)">
              Expires {{ license.expiry_date }} | {{ license.issuing_country }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-top: 1.5rem">
      <h3 style="margin-bottom: 1rem">Assigned Routes</h3>
      <div style="display: flex; flex-direction: column; gap: 0.75rem">
        <div v-for="assignment in assignments" :key="String(assignment.uuid)" class="card" style="background: var(--bg-secondary)">
          <div style="display: flex; justify-content: space-between; gap: 1rem">
            <div>
              <div style="font-weight: 600">{{ assignment.origin_address }}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted)">to {{ assignment.dest_address }}</div>
            </div>
            <div style="text-align: right">
              <div class="badge badge-info">{{ assignment.status }}</div>
              <div style="font-size: 0.8rem; color: var(--text-muted)">{{ assignment.order_id }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
