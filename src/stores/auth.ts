import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/client'
import { sampleGuestUser } from '@/lib/sample-data'

export type UserRole = 'ADMIN' | 'WAREHOUSE_MANAGER' | 'DRIVER' | 'CUSTOMER'

export interface AuthUser {
  userId: string
  email: string
  role: UserRole
  sessionId: string
}

export const useAuthStore = defineStore(
  'auth',
  () => {
    const user = ref<AuthUser | null>(null)
    const accessToken = ref<string | null>(null)
    const loading = ref(false)
    const error = ref<string | null>(null)

    const isAuthenticated = computed(() => !!user.value && !!accessToken.value)
    const activeUser = computed(() => user.value ?? sampleGuestUser)
    const isPreviewMode = computed(() => !user.value || !accessToken.value)
    const isAdmin = computed(() => activeUser.value.role === 'ADMIN')

    function setToken(token: string) {
      accessToken.value = token
      sessionStorage.setItem('sl_access_token', token)
    }

    async function login(email: string, password: string) {
      loading.value = true
      error.value = null
      try {
        const res = await authApi.login({ email, password })
        const data = res.data?.data
        if (data?.accessToken) {
          setToken(data.accessToken)
          user.value = {
            userId: data.userId,
            email,
            role: data.role ?? 'CUSTOMER',
            sessionId: '',
          }
          await fetchMe()
          localStorage.setItem('sl_role', data.role ?? 'CUSTOMER')
          localStorage.setItem('sl_user_email', email)
        }
        return true
      } catch (e: unknown) {
        const msg = (e as { response?: { data?: { error?: { message?: string } } } })?.response
          ?.data?.error?.message
        error.value = msg ?? 'Login failed'
        return false
      } finally {
        loading.value = false
      }
    }

    async function logout() {
      try {
        await authApi.logout()
      } catch {
        /* ignore */
      }
      user.value = null
      accessToken.value = null
      sessionStorage.removeItem('sl_access_token')
      localStorage.removeItem('sl_role')
      localStorage.removeItem('sl_user_email')
      error.value = null
    }

    async function fetchMe() {
      try {
        const res = await authApi.me()
        const data = res.data?.data
        if (data) user.value = data as AuthUser
      } catch {
        /* silent */
      }
    }

    async function tryRestoreSession() {
      const token = sessionStorage.getItem('sl_access_token')
      if (!token) return false
      accessToken.value = token
      try {
        await fetchMe()
        return !!user.value
      } catch {
        return false
      }
    }

    function clearError() {
      error.value = null
    }

    return {
      user,
      activeUser,
      accessToken,
      loading,
      error,
      isAuthenticated,
      isPreviewMode,
      isAdmin,
      login,
      logout,
      fetchMe,
      tryRestoreSession,
      clearError,
    }
  },
)
