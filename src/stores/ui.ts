import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  text: string
}

export const useUiStore = defineStore('ui', () => {
  const toasts = ref<ToastMessage[]>([])
  const sidebarOpen = ref(true)

  function toast(type: ToastMessage['type'], text: string, duration = 3500) {
    const id = crypto.randomUUID()
    toasts.value.push({ id, type, text })
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id)
    }, duration)
  }

  function success(text: string) {
    toast('success', text)
  }
  function error(text: string) {
    toast('error', text)
  }
  function info(text: string) {
    toast('info', text)
  }
  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  return { toasts, sidebarOpen, toast, success, error, info, toggleSidebar }
})
