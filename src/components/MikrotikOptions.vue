<template>
  <section class="card" aria-labelledby="mikrotik-label">
    <div class="card-label" id="mikrotik-label">
      <span class="step-badge">4</span>
      <span>MikroTik {{ store.modelId === 'rb912' ? 'Wireless & Bridge' : 'RouterOS Bridge' }}</span>
    </div>

    <!-- Standard Switch Options (Non-RB912) -->
    <template v-if="store.modelId !== 'rb912'">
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
    </template>

    <!-- Dedicated RB912 Wireless (wlan1) & Bridge Options -->
    <template v-else>
      <div class="form-grid">
        <!-- Bridge Name -->
        <div class="field">
          <label for="rb912-bridge-name">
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
              id="rb912-bridge-name"
              v-model.trim="store.bridgeName"
              type="text"
              placeholder="bridge1"
              class="mono"
            />
          </div>
          <span class="field-hint">Bridges ether1 + wlan1 together without horizon.</span>
        </div>

        <!-- Wireless Role Selection -->
        <div class="field">
          <label for="wireless-role">
            <span>Wireless Role</span>
          </label>
          <div class="select-container">
            <select id="wireless-role" v-model="store.wirelessRole" class="mono">
              <option value="sector">Sector (AP Bridge)</option>
              <option value="link">Link (PtP Bridge / Station WDS)</option>
            </select>
          </div>
          <span class="field-hint">
            {{ store.wirelessRole === 'sector' ? '802.11 protocol, 20MHz channel' : 'nv2-nstreme protocol, 20/40MHz Ce' }}
          </span>
        </div>

        <!-- Link Mode Selection (Visible when Link is selected) -->
        <div class="field" v-if="store.wirelessRole === 'link'">
          <label for="wireless-link-mode">
            <span>Link Mode</span>
          </label>
          <div class="select-container">
            <select id="wireless-link-mode" v-model="store.wirelessLinkMode" class="mono">
              <option value="bridge">bridge (Master / AP Side)</option>
              <option value="station-wds">station-wds (Client / Station Side)</option>
            </select>
          </div>
          <span class="field-hint">Select bridge for transmitter or station-wds for receiver.</span>
        </div>

        <!-- Frequency -->
        <div class="field">
          <label for="wireless-freq">
            <span>Frequency (MHz)</span>
          </label>
          <div class="input-container">
            <span class="input-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M2 12h20M7 8v8M12 4v16M17 8v8" />
              </svg>
            </span>
            <input
              id="wireless-freq"
              v-model.trim="store.wirelessFrequency"
              type="text"
              placeholder="5225"
              class="mono"
            />
          </div>
        </div>

        <!-- Scan List -->
        <div class="field">
          <label for="wireless-scan">
            <span>Scan List</span>
          </label>
          <div class="input-container">
            <span class="input-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 3h18v18H3z" />
                <path d="M7 12h10M12 7v10" />
              </svg>
            </span>
            <input
              id="wireless-scan"
              v-model.trim="store.wirelessScanList"
              type="text"
              placeholder="5000-6000"
              class="mono"
            />
          </div>
        </div>
      </div>

      <!-- Wireless Specs Summary Badges -->
      <div class="wireless-spec-grid">
        <div class="w-badge">
          <span class="w-label">Band</span>
          <span class="w-val mono">5GHz - A/N</span>
        </div>
        <div class="w-badge">
          <span class="w-label">HT Chains</span>
          <span class="w-val mono">TX 0,1 / RX 0,1</span>
        </div>
        <div class="w-badge">
          <span class="w-label">Freq Mode</span>
          <span class="w-val mono">superchannel</span>
        </div>
        <div class="w-badge">
          <span class="w-label">WDS Mode</span>
          <span class="w-val mono">Dynamic ({{ store.bridgeName || 'bridge1' }})</span>
        </div>
      </div>
    </template>
  </section>
</template>

<script setup>
import { useConfigStore } from '@/stores/configStore'
const store = useConfigStore()
</script>
