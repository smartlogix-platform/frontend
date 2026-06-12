<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { authApi } from '@/api/client'
import { generateCodeVerifier, generateCodeChallenge } from '@/utils/pkce'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const ui = useUiStore()

const email = ref('')
const password = ref('')
const isLoading = ref(false)
const usePkce = ref(false) // Toggle between standard JWT and PKCE auth flow

const handleStandardLogin = async () => {
  isLoading.value = true
  const success = await auth.login(email.value, password.value)
  isLoading.value = false

  if (success) {
    ui.success('Login successful!')
    const redirect = (route.query.redirect as string) || '/dashboard'
    router.push(redirect)
  } else {
    ui.error(auth.error || 'Invalid credentials')
  }
}

// Implement RFC 7636 PKCE Flow for public clients
const handlePkceLogin = async () => {
  isLoading.value = true
  try {
    const verifier = generateCodeVerifier()
    const challenge = await generateCodeChallenge(verifier)
    const state = crypto.randomUUID()

    // In a real app, we'd redirect to an authorization server.
    // For this demo, we simulate the flow locally
    sessionStorage.setItem('pkce_verifier', verifier)
    sessionStorage.setItem('pkce_state', state)

    // Call the proxy endpoint to authorize and get a code
    const res = await authApi.pkceAuthorize({
      clientId: 'smartlogix-web',
      redirectUri: window.location.origin + '/callback',
      codeChallenge: challenge,
      scope: 'openid profile',
      state,
    })

    const { code } = res.data.data

    // Simulate redirection to callback handler
    router.push(`/callback?code=${code}&state=${state}`)
  } catch (error) {
    ui.error('PKCE Authorization failed')
    console.error(error)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="login-wrapper">
    <div class="login-container">
      <div class="login-header">
        <div class="logo">
          <div class="logo-icon">S</div>
          <h2>Smart<span>Logix</span></h2>
        </div>
        <p>Sign in to access your dashboard</p>
      </div>

      <form
        class="login-form"
        @submit.prevent="usePkce ? handlePkceLogin() : handleStandardLogin()"
      >
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input
            type="email"
            class="input"
            v-model="email"
            placeholder="admin@smartlogix.com"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Password</label>
          <input type="password" class="input" v-model="password" placeholder="••••••••" required />
        </div>

        <div class="form-group auth-mode">
          <label class="checkbox-container">
            <input type="checkbox" v-model="usePkce" />
            <span class="checkmark"></span>
            Use PKCE Authorization Code Flow
          </label>
        </div>

        <button type="submit" class="btn btn-primary login-btn" :disabled="isLoading">
          <span v-if="isLoading" class="spinner"></span>
          <span v-else>Sign In</span>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: var(--bg-primary);
  background-image: radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 50%);
}

.login-container {
  width: 100%;
  max-width: 400px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 2.5rem;
  box-shadow: var(--shadow-lg);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
  color: white;
}

.logo h2 {
  font-size: 1.5rem;
}

.logo h2 span {
  color: var(--accent-primary);
}

.login-header p {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.login-btn {
  width: 100%;
  justify-content: center;
  padding: 0.75rem;
  font-size: 1rem;
  margin-top: 1rem;
}

.auth-mode {
  margin-top: -0.5rem;
}

.checkbox-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);
  cursor: pointer;
}
</style>
