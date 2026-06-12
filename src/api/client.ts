// HTTP client wrapping axios with auth, interceptors, and error handling
import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

function createClient(baseURL: string): AxiosInstance {
  const client = axios.create({ baseURL, withCredentials: true, timeout: 10000 })

  // Attach Bearer token from in-memory store (refreshed from sessionStorage/cookie)
  client.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('sl_access_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    const reqId = crypto.randomUUID()
    config.headers['x-request-id'] = reqId
    return config
  })

  // Auto-refresh on 401
  client.interceptors.response.use(
    (r) => r,
    async (error) => {
      if (error.response?.status === 401 && !error.config._retry) {
        error.config._retry = true
        try {
          const res = await axios.post(`${API_BASE}/v1/auth/refresh`, {}, { withCredentials: true })
          const token = res.data?.data?.accessToken
          if (token) {
            sessionStorage.setItem('sl_access_token', token)
            error.config.headers.Authorization = `Bearer ${token}`
            return client(error.config)
          }
        } catch {
          sessionStorage.removeItem('sl_access_token')
          window.location.href = '/login'
        }
      }
      return Promise.reject(error)
    },
  )

  return client
}

export const api = createClient(`${API_BASE}/v1`)

// Typed helpers
export const authApi = {
  register: (d: { email: string; password: string; fullName: string; role?: string }) =>
    api.post('/auth/register', d),
  login: (d: { email: string; password: string }) => api.post('/auth/login', d),
  refresh: () => api.post('/auth/refresh'),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  pkceAuthorize: (d: Record<string, string>) => api.post('/auth/authorize', d),
  pkceToken: (d: Record<string, string>) => api.post('/auth/token', d),
}

export const driversApi = {
  health: () => api.get('/drivers/health'),
  list: () => api.get('/drivers'),
  get: (id: string) => api.get(`/drivers/${id}`),
  create: (d: Record<string, unknown>) => api.post('/drivers', d),
  update: (id: string, d: Record<string, unknown>) => api.patch(`/drivers/${id}`, d),
  licenses: (id: string) => api.get(`/drivers/${id}/licenses`),
  assignments: (id: string) => api.get(`/drivers/${id}/assignments`),
  assignRoute: (id: string, d: Record<string, unknown>) =>
    api.post(`/drivers/${id}/assign-route`, d),
}

export const ordersApi = {
  list: (params?: Record<string, string>) => api.get('/orders', { params }),
  get: (id: string) => api.get(`/orders/${id}`),
  create: (d: Record<string, unknown>) => api.post('/orders', d),
  cancel: (id: string, reason?: string) => api.patch(`/orders/${id}/cancel`, { reason }),
  updateStatus: (id: string, status: string) => api.patch(`/orders/${id}/status`, { status }),
}

export const inventoryApi = {
  warehouses: () => api.get('/inventory/warehouses'),
  products: (params?: Record<string, string>) => api.get('/inventory/products', { params }),
  stock: (params?: Record<string, string>) => api.get('/inventory/stock', { params }),
  adjustStock: (d: Record<string, unknown>) => api.post('/inventory/stock/adjust', d),
}

export const trackingApi = {
  history: (vehicleId: string, from?: string, to?: string) =>
    api.get(`/tracking/vehicles/${vehicleId}/history`, { params: { from, to } }),
  lastPosition: (vehicleId: string) => api.get(`/tracking/vehicles/${vehicleId}/last`),
  nearby: (lat: number, lng: number, radius = 10) =>
    api.get('/tracking/vehicles/nearby', { params: { lat, lng, radius } }),
  geofences: () => api.get('/tracking/geofences'),
  sessions: (vehicleId: string) => api.get(`/tracking/sessions/${vehicleId}`),
}

export const analyticsApi = {
  kpis: (params?: Record<string, string>) => api.get('/analytics/kpis', { params }),
  reports: () => api.get('/analytics/reports'),
  requestReport: (d: Record<string, unknown>) => api.post('/analytics/reports', d),
  auditLogs: (params?: Record<string, string>) => api.get('/analytics/audit', { params }),
}

export const notificationsApi = {
  list: (params?: Record<string, string>) => api.get('/notifications', { params }),
}
