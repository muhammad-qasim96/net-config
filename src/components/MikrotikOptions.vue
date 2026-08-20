<template>
  <section class="card" aria-labelledby="mikrotik-label">
    <div class="card-label" id="mikrotik-label">
      <span class="step-badge">4</span>
      <span>MikroTik RouterOS Bridge</span>
    </div>
    <div class="form-grid">
      <!-- Bridge Name -->
      <div class="field">
        <label for="mt-bridge-name">
          <span>Bridge Interface Name</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
            </svg>
          </span>
          <input
            id="mt-bridge-name"
            v-model.trim="store.bridgeName"
            type="text"
            placeholder="bridge1"
            class="mono"
          />
        </div>
      </div>

      <!-- Service Port -->
      <div class="field">
        <label for="mt-service-port">
          <span>Service Port</span>
          <span class="opt-tag">optional</span>
        </label>
        <div class="select-container">
          <select id="mt-service-port" v-model="store.mtServicePort" class="mono">
            <option value="">— None (All in Horizon) —</option>
            <option v-for="p in (store.currentModel?.ports || [])" :key="p" :value="p">{{ p }}</option>
          </select>
        </div>
        <span class="field-hint">Added to bridge with horizon=none for uplink or router connection.</span>
      </div>
    </div>

    <!-- Toggle Horizon -->
    <div class="toggle-container">
      <label class="switch-control" for="toggle-horizon">
        <span class="switch-track">
          <input id="toggle-horizon" type="checkbox" v-model="store.useHorizon" />
          <span class="switch-thumb"></span>
        </span>
        <div class="switch-text">
          <span class="switch-title">Port Horizon Isolation</span>
          <span class="field-hint">Sets horizon=1 on access ports to prevent subscriber cross-talk</span>
        </div>
      </label>
    </div>

    <!-- Toggle Fast-Forward -->
    <div class="toggle-container">
      <label class="switch-control" for="toggle-fastfwd">
        <span class="switch-track">
          <input id="toggle-fastfwd" type="checkbox" v-model="store.useFastFwd" />
          <span class="switch-thumb"></span>
        </span>
        <div class="switch-text">
          <span class="switch-title">Bridge Fast-Forward</span>
          <span class="field-hint">Enables fast cut-through frame forwarding</span>
        </div>
      </label>
    </div>
  </section>
</template>

<script setup>
import { useConfigStore } from '@/stores/configStore'
const store = useConfigStore()
</script>
