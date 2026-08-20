<template>
  <section class="card" aria-labelledby="network-label">
    <div class="card-label" id="network-label">
      <span class="step-badge">3</span>
      <span>Network Parameters</span>
    </div>
    <div class="form-grid">
      <!-- IP Address -->
      <div class="field">
        <label for="net-ip">
          <span>Device IP Address</span>
          <span class="req-dot">*</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </span>
          <input
            id="net-ip"
            v-model.trim="store.ip"
            type="text"
            inputmode="decimal"
            placeholder="192.168.1.1"
            class="mono"
            autocomplete="off"
            spellcheck="false"
          />
        </div>
      </div>

      <!-- Subnet Mask -->
      <div class="field">
        <label for="net-mask">
          <span>Subnet Mask</span>
          <span class="req-dot">*</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          </span>
          <input
            id="net-mask"
            v-model.trim="store.mask"
            type="text"
            inputmode="decimal"
            placeholder="255.255.255.0"
            class="mono"
            autocomplete="off"
            spellcheck="false"
          />
        </div>
      </div>

      <!-- Default Gateway -->
      <div class="field">
        <label for="net-gw">
          <span>Default Gateway</span>
          <span class="req-dot">*</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </span>
          <input
            id="net-gw"
            v-model.trim="store.gateway"
            type="text"
            inputmode="decimal"
            placeholder="192.168.1.254"
            class="mono"
            autocomplete="off"
            spellcheck="false"
          />
        </div>
      </div>

      <!-- DNS Server -->
      <div class="field">
        <label for="net-dns">
          <span>DNS Server</span>
          <span class="opt-tag">optional</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
          </span>
          <input
            id="net-dns"
            v-model.trim="store.dns"
            type="text"
            inputmode="decimal"
            placeholder="8.8.8.8"
            class="mono"
            autocomplete="off"
            spellcheck="false"
          />
        </div>
      </div>

      <!-- Hostname -->
      <div class="field">
        <label for="net-host">
          <span>Device Hostname</span>
          <span class="opt-tag">optional</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
              <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
              <line x1="6" y1="6" x2="6.01" y2="6" />
              <line x1="6" y1="18" x2="6.01" y2="18" />
            </svg>
          </span>
          <input
            id="net-host"
            v-model.trim="store.hostname"
            type="text"
            placeholder="SW-CORE-01"
            class="mono"
            autocomplete="off"
            spellcheck="false"
          />
        </div>
      </div>

      <!-- Password -->
      <div class="field">
        <label for="net-pwd">
          <span>Admin Password</span>
          <span class="opt-tag">optional</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <input
            id="net-pwd"
            v-model="store.password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="••••••••••••"
            class="mono"
            autocomplete="off"
          />
          <button
            type="button"
            class="input-action-btn"
            :title="showPassword ? 'Hide password' : 'Show password'"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
            @click="showPassword = !showPassword"
          >
            <svg v-if="!showPassword" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const store = useConfigStore()
const showPassword = ref(false)
</script>
