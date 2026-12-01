<template>
  <section class="card" aria-labelledby="cisco-label">
    <div class="card-label" id="cisco-label">
      <span class="step-badge">4</span>
      <span>Cisco Switchport & VLAN</span>
    </div>
    <div class="form-grid">
      <!-- Service Port -->
      <div class="field">
        <label for="cisco-service-port">
          <span>Service Port</span>
          <span class="opt-tag">optional</span>
        </label>
        <div class="select-container">
          <select id="cisco-service-port" v-model="store.servicePort" class="mono">
            <option value="">— None (Standard Access) —</option>
            <option v-for="p in (store.currentModel?.ports || [])" :key="p" :value="p">{{ p }}</option>
          </select>
        </div>
        <span class="field-hint">Access mode without protection — for server or management links.</span>
      </div>

      <!-- Access VLAN -->
      <div class="field">
        <label for="cisco-vlan-id">
          <span>Access VLAN ID</span>
        </label>
        <div class="input-container">
          <span class="input-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </span>
          <input
            id="cisco-vlan-id"
            v-model.trim="store.vlanId"
            type="number"
            min="1"
            max="4094"
            placeholder="1"
            class="mono"
          />
        </div>
        <span class="field-hint">Default is 1. Applies VLAN membership to all access ports and SVI.</span>
      </div>
    </div>

    <!-- Toggle Port Protection -->
    <div class="toggle-container">
      <label class="switch-control" for="toggle-protected">
        <span class="switch-track">
          <input id="toggle-protected" type="checkbox" v-model="store.portsProtected" />
          <span class="switch-thumb"></span>
        </span>
        <div class="switch-text">
          <span class="switch-title">Switchport Protected (L2 Client Isolation)</span>
          <span class="field-hint">Blocks direct forwarding between protected ports on the same switch.</span>
        </div>
      </label>
    </div>

    <div v-if="store.currentModel?.uplinks.length" class="toggle-container">
      <label class="switch-control" for="toggle-uplinks-as-access">
        <span class="switch-track">
          <input
            id="toggle-uplinks-as-access"
            v-model="store.uplinksAsAccess"
            type="checkbox"
            role="switch"
          />
          <span class="switch-thumb"></span>
        </span>
        <span class="switch-text">
          <span class="switch-title">Use Uplinks as Access Ports</span>
          <span class="field-hint">Selected uplinks use the Access VLAN with switchport protection off.</span>
        </span>
      </label>
    </div>
  </section>
</template>

<script setup>
import { useConfigStore } from '@/stores/configStore'
const store = useConfigStore()
</script>
