<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { authApi } from '@/api/client'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const ui = useUiStore()

const status = ref('Processing PKCE Authorization Code Exchange...')

onMounted(async () => {
  const code = route.query.code as string
  const state = route.query.state as string

  if (!code) {
    status.value = 'Error: No authorization code found'
    setTimeout(() => router.push('/login'), 2000)
    return
  }

  const storedState = sessionStorage.getItem('pkce_state')
  const verifier = sessionStorage.getItem('pkce_verifier')

  if (!storedState || !verifier || state !== storedState) {
    status.value = 'Error: Invalid state or missing verifier. Potential CSRF attack.'
    setTimeout(() => router.push('/login'), 3000)
    return
  }

  try {
    // Exchange the code and verifier for a token
    const res = await authApi.pkceToken({
      grantType: 'authorization_code',
      code,
      redirectUri: window.location.origin + '/callback',
      clientId: 'smartlogix-web',
      codeVerifier: verifier,
    })

    const token = res.data.data.accessToken
    if (token) {
      status.value = 'Exchange successful! Fetching profile...'
      // Manually set auth state
      auth.accessToken = token
      sessionStorage.setItem('sl_access_token', token)

      await auth.fetchMe()
      ui.success('PKCE Authentication successful')
      router.push('/dashboard')
    } else {
      throw new Error('No token received')
    }
  } catch (error) {
    console.error(error)
    status.value = 'Token exchange failed.'
    ui.error('PKCE Token Exchange Failed')
    setTimeout(() => router.push('/login'), 2000)
  } finally {
    sessionStorage.removeItem('pkce_verifier')
    sessionStorage.removeItem('pkce_state')
  }
})
</script>

<template>
  <div class="callback-view">
    <div class="card glass">
      <div class="spinner"></div>
      <p>{{ status }}</p>
    </div>
  </div>
</template>

<style scoped>
.callback-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem 3rem;
  text-align: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border-width: 3px;
}
</style>
