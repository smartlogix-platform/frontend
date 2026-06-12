<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { trackingApi } from '@/api/client'
import { sampleVehicles } from '@/lib/sample-data'
import L from 'leaflet'

const mapContainer = ref<HTMLElement | null>(null)
let map: L.Map | null = null
const markers = new Map<string, L.Marker>()
const vehicles = ref<any[]>([])
const usingSampleData = ref(false)

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

L.Marker.prototype.options.icon = defaultIcon

const renderVehicles = (items: any[]) => {
  vehicles.value = items

  items.forEach((v) => {
    if (v.location?.coordinates && map) {
      const [lng, lat] = v.location.coordinates
      const marker = L.marker([lat, lng])
        .bindPopup(`<b>Vehicle ${String(v.vehicleId).slice(0, 8)}</b><br/>Speed: ${v.speed} km/h`)
        .addTo(map)
      markers.set(v.vehicleId, marker)
    }
  })

  if (markers.size > 0 && map) {
    const group = new L.FeatureGroup(Array.from(markers.values()))
    map.fitBounds(group.getBounds().pad(0.1))
  }
}

onMounted(async () => {
  if (mapContainer.value) {
    map = L.map(mapContainer.value).setView([30.3753, 69.3451], 5)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
    }).addTo(map)
  }

  try {
    const res = await trackingApi.nearby(30.3753, 69.3451, 1000)
    const liveVehicles = res.data?.data || []
    usingSampleData.value = liveVehicles.length === 0
    renderVehicles(liveVehicles.length > 0 ? liveVehicles : sampleVehicles)
  } catch {
    usingSampleData.value = true
    renderVehicles(sampleVehicles)
  }
})

onUnmounted(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<template>
  <div style="display: flex; flex-direction: column; height: calc(100vh - var(--header-height) - 3rem)">
    <div class="page-header">
      <div>
        <h1 class="page-title">Live Tracking</h1>
        <p class="page-subtitle">Real-time GPS telemetry of your active fleet.</p>
      </div>
      <div style="display: flex; align-items: center; gap: 1rem">
        <span class="badge" :class="usingSampleData ? 'badge-warning' : 'badge-success'">
          {{ usingSampleData ? 'Preview Feed' : 'Live Feed' }}
        </span>
      </div>
    </div>

    <div class="card" style="flex: 1; padding: 0; overflow: hidden; position: relative">
      <div ref="mapContainer" style="width: 100%; height: 100%; min-height: 400px; z-index: 1"></div>

      <div
        class="glass"
        style="
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 300px;
          z-index: 1000;
          border-radius: var(--radius-md);
          padding: 1rem;
        "
      >
        <h3 style="margin-bottom: 0.5rem; font-size: 0.95rem">Active Fleet</h3>
        <div style="display: flex; flex-direction: column; gap: 0.5rem; max-height: 300px; overflow-y: auto">
          <div
            v-for="v in vehicles"
            :key="v.vehicleId"
            style="
              background: var(--bg-card);
              padding: 0.75rem;
              border-radius: var(--radius-sm);
              border: 1px solid var(--border);
            "
          >
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; font-weight: 600">
                {{ String(v.vehicleId).slice(0, 8) }}
              </span>
              <span class="badge" :class="v.speed > 0 ? 'badge-success' : 'badge-warning'" style="font-size: 0.65rem">
                {{ v.speed > 0 ? 'MOVING' : 'IDLE' }}
              </span>
            </div>
            <div style="font-size: 0.75rem; color: var(--text-secondary); display: flex; justify-content: space-between">
              <span>Speed: {{ v.speed }} km/h</span>
              <span>Updated: {{ new Date(v.ts).toLocaleTimeString() }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.leaflet-popup-content-wrapper,
.leaflet-popup-tip {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
}
</style>
