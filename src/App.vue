<script setup lang="ts">
import { useUiStore } from '@/stores/ui'
import { RouterView } from 'vue-router'

const ui = useUiStore()
</script>

<template>
  <RouterView />

  <!-- Global Toast Container -->
  <div class="toast-container">
    <div v-for="t in ui.toasts" :key="t.id" :class="['toast', `toast-${t.type}`]">
      <span v-if="t.type === 'success'">✓</span>
      <span v-else-if="t.type === 'error'">✕</span>
      <span v-else>ℹ</span>
      {{ t.text }}
    </div>
  </div>
</template>
