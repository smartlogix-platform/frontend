<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()

const handleLogout = async () => {
  await auth.logout()
  ui.success('Preview mode enabled')
  router.push('/dashboard')
}

const navItems = computed(() => {
  const role = auth.activeUser.role
  const items = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    },
  ]

  if (role === 'ADMIN' || role === 'WAREHOUSE_MANAGER' || role === 'CUSTOMER') {
    items.push({
      name: 'Orders',
      path: '/orders',
      icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z',
    })
  }

  if (role === 'ADMIN' || role === 'WAREHOUSE_MANAGER') {
    items.push({
      name: 'Inventory',
      path: '/inventory',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    })
  }

  if (role === 'ADMIN') {
    items.push({
      name: 'Drivers',
      path: '/drivers',
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    })
  }

  items.push({
    name: 'Tracking',
    path: '/tracking',
    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
  })

  if (role === 'ADMIN') {
    items.push({
      name: 'Analytics',
      path: '/analytics',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    })
  }

  items.push({
    name: 'Notifications',
    path: '/notifications',
    icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  })

  return items
})
</script>

<template>
  <div class="app-layout">
    <aside
      class="sidebar"
      :style="{ transform: ui.sidebarOpen ? 'translateX(0)' : 'translateX(-100%)' }"
    >
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">S</div>
        <div class="sidebar-logo-text">Smart<span>Logix</span></div>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section-label">Main Menu</div>
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          active-class="active"
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"></path>
          </svg>
          {{ item.name }}
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <button class="nav-item" @click="handleLogout">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            ></path>
          </svg>
          {{ auth.isPreviewMode ? 'Stay In Preview' : 'Sign Out' }}
        </button>
      </div>
    </aside>

    <main class="app-main" :style="{ marginLeft: ui.sidebarOpen ? 'var(--sidebar-width)' : '0' }">
      <header class="app-header">
        <div style="display: flex; align-items: center; gap: 1rem">
          <button @click="ui.toggleSidebar" class="btn btn-secondary" style="padding: 0.4rem; border-radius: 50%">
            <svg style="width: 20px; height: 20px" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>

          <div class="badge badge-primary" style="text-transform: capitalize">
            {{ auth.activeUser.role.replace('_', ' ').toLowerCase() }} Portal
          </div>
          <div v-if="auth.isPreviewMode" class="badge badge-warning">Guest Preview</div>
        </div>

        <div style="display: flex; align-items: center; gap: 1rem">
          <router-link to="/notifications" class="btn btn-secondary" style="padding: 0.4rem; border-radius: 50%; position: relative">
            <svg style="width: 20px; height: 20px" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              ></path>
            </svg>
            <span
              style="
                position: absolute;
                top: 0px;
                right: 0px;
                width: 8px;
                height: 8px;
                background: var(--accent-danger);
                border-radius: 50%;
              "
            ></span>
          </router-link>

          <div style="display: flex; align-items: center; gap: 0.75rem">
            <div style="text-align: right; line-height: 1.2">
              <div style="font-weight: 600; font-size: 0.85rem">{{ auth.activeUser.email }}</div>
              <div style="font-size: 0.7rem; color: var(--text-muted)">
                {{ auth.isPreviewMode ? 'Preview Session' : auth.activeUser.role }}
              </div>
            </div>
            <div class="avatar">{{ auth.activeUser.email.charAt(0).toUpperCase() }}</div>
          </div>
        </div>
      </header>

      <div class="app-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
