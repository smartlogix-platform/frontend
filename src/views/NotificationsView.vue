<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { notificationsApi } from '@/api/client'
import { useAuthStore } from '@/stores/auth'
import { sampleNotifications } from '@/lib/sample-data'

const auth = useAuthStore()
const notifications = ref<any[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const params = auth.user?.userId ? { userId: auth.user.userId } : undefined
    const res = await notificationsApi.list(params)
    const liveNotifications = res.data?.data || []
    notifications.value = liveNotifications.length > 0 ? liveNotifications : [...sampleNotifications]
  } catch {
    notifications.value = [...sampleNotifications]
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">Notifications</h1>
        <p class="page-subtitle">Your alerts, messages, and system events.</p>
      </div>
      <div class="badge badge-warning">Sample Data</div>
    </div>

    <div class="card">
      <div v-if="loading" style="padding: 3rem; text-align: center">
        <div class="spinner" style="margin: 0 auto"></div>
      </div>

      <div v-else style="display: flex; flex-direction: column; gap: 1rem">
        <div
          v-for="notif in notifications"
          :key="notif._id"
          class="card"
          style="background: var(--bg-secondary); display: flex; gap: 1rem; align-items: flex-start"
        >
          <div class="avatar" style="background: var(--accent-primary)">i</div>
          <div style="flex: 1">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem">
              <h4 style="font-weight: 600; font-size: 0.95rem">{{ notif.subject }}</h4>
              <span style="font-size: 0.75rem; color: var(--text-muted)">{{ new Date(notif.createdAt).toLocaleString() }}</span>
            </div>
            <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.5">
              {{ notif.bodyPreview }}
            </p>

            <div style="margin-top: 0.75rem; display: flex; gap: 0.5rem">
              <span class="badge badge-neutral" style="font-size: 0.65rem">{{ notif.eventType }}</span>
              <span class="badge" :class="notif.status === 'SENT' ? 'badge-success' : 'badge-warning'" style="font-size: 0.65rem">
                {{ notif.channel }} : {{ notif.status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
