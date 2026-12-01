<template>
  <section class="card port-card" aria-labelledby="port-grid-heading">
    <div class="port-header">
      <div class="card-label" id="port-grid-heading" style="margin-bottom: 0">
        <span class="step-badge">5</span>
        <span>Port Selection</span>
      </div>
      <div class="port-actions">
        <button type="button" class="btn-sm" title="Select All Ports" @click="store.selectAll()">All</button>
        <button type="button" class="btn-sm" title="Select Access Ports Only" @click="store.selectAccessOnly()">Access</button>
        <button type="button" class="btn-sm" title="Select Uplink Ports Only" @click="store.selectUplinksOnly()">Uplinks</button>
        <button type="button" class="btn-sm clear" title="Clear Selection" @click="store.clearAll()">None</button>
      </div>
    </div>

    <!-- Port Matrix Grid -->
    <div class="port-grid">
      <button
        v-for="port in (store.currentModel?.ports || [])"
        :key="port"
        type="button"
        class="port-chip"
        :class="{
          selected: store.isSelected(port),
          uplink: store.isUplink(port),
          service: store.servicePort === port || store.mtServicePort === port
        }"
        :title="`${port} (Click to toggle)`"
        :aria-checked="store.isSelected(port)"
        role="checkbox"
        @click="store.togglePort(port)"
      >
        <span class="port-name">{{ shortName(port) }}</span>
        <span v-if="store.isUplink(port)" class="uplink-pill">UL</span>
        <span v-else-if="store.servicePort === port || store.mtServicePort === port" class="service-pill">SVC</span>
      </button>
    </div>

    <!-- Port Legend & Stats -->
    <div class="port-footer">
      <div class="port-legend">
        <span class="legend-item">
          <span class="legend-dot access"></span> Access Port
        </span>
        <span class="legend-item">
          <span class="legend-dot uplink"></span>
          {{ store.brand === 'cisco' && store.uplinksAsAccess ? 'Uplink / Unprotected Access' : 'Uplink / Trunk' }}
        </span>
        <span class="legend-item" v-if="store.servicePort || store.mtServicePort">
          <span class="legend-dot service"></span> Service Port
        </span>
      </div>
      <div class="port-stats">
        <span class="stats-counter mono">
          <strong>{{ store.selectedPorts.length }}</strong> / {{ store.currentModel?.ports?.length || 0 }} selected
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useConfigStore } from '@/stores/configStore'
const store = useConfigStore()

function shortName(port) {
  return port
    .replace('GigabitEthernet', 'Gi')
    .replace('FastEthernet', 'Fa')
    .replace('TenGigabitEthernet', 'Te')
    .replace('sfp-sfpplus', 'SFP+')
}
</script>
