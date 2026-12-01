<template>
  <div class="app-layout">
    <!-- Sidebar -->
    <aside class="app-sidebar">
      <div class="sidebar-header">
        <div class="logo-wrapper">
          <div class="logo-mark">
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="6" fill="#00E5A0" />
              <path
                d="M7 14h14M14 7v14M7 9l3 3-3 3M21 9l-3 3 3 3"
                stroke="#0A0F1D"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="logo-text">
            <span class="app-name">NetConfig</span>
            <span class="app-tag">Studio</span>
          </div>
        </div>

        <nav class="sidebar-nav" aria-label="Main Navigation">
          <a class="nav-link active" href="#" aria-current="page">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <span>Config Generator</span>
          </a>
          <a class="nav-link disabled" href="#" title="Preset profiles (coming soon)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
            <span>Saved Profiles</span>
            <span class="soon-badge">Soon</span>
          </a>
        </nav>
      </div>

      <div class="sidebar-bottom">
        <div class="status-indicator">
          <span class="status-dot"></span>
          <span class="status-label">Engine Ready</span>
        </div>
        <span class="version-tag mono">v1.5.0</span>
      </div>
    </aside>

    <!-- Main Workspace -->
    <main class="app-main">
      <header class="main-header">
        <div class="header-info">
          <div class="breadcrumb mono">
            <span>NetConfig</span>
            <span class="sep">/</span>
            <span class="platform">{{ store.brand === 'cisco' ? 'Cisco IOS' : 'MikroTik' }}</span>
            <span class="sep">/</span>
            <span class="model">{{ store.currentModel?.name || '' }}</span>
          </div>
          <h1 class="page-heading">Network Device CLI Generator</h1>
          <p class="page-sub">
            Assemble interface configurations, port protection matrices, and management SVI parameters into paste-ready scripts.
          </p>
        </div>

        <div class="header-badge-wrap">
          <span class="platform-badge" :class="store.brand">
            <span class="badge-dot"></span>
            {{ store.brand === 'cisco' ? 'Cisco Catalyst' : 'MikroTik RouterOS' }}
          </span>
        </div>
      </header>

      <!-- 2-Column Content Grid -->
      <div class="main-grid">
        <!-- Left Column: Inputs & Parameters -->
        <div class="grid-column form-column">
          <BrandSelector />
          <ModelSelector />
          <NetworkForm />
          <CiscoOptions v-if="store.brand === 'cisco'" />
          <MikrotikOptions v-else />
        </div>

        <!-- Right Column: Port Matrix & Output -->
        <div class="grid-column output-column">
          <PortGrid />

          <!-- Validation Error Box -->
          <transition name="slide-fade">
            <div v-if="store.errors.length" class="validation-alert" role="alert" aria-live="assertive">
              <svg class="alert-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <div class="alert-body">
                <div class="alert-title">Configuration Incomplete</div>
                <ul class="alert-items">
                  <li v-for="e in store.errors" :key="e">{{ e }}</li>
                </ul>
              </div>
            </div>
          </transition>

          <!-- Primary Generate Action Button -->
          <button type="button" class="generate-btn" @click="store.generate()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span>Generate Configuration</span>
          </button>

          <!-- Output Terminal Component -->
          <transition name="fade">
            <ConfigOutput v-if="store.hasConfig" />
          </transition>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useConfigStore } from '@/stores/configStore'
import BrandSelector from '@/components/BrandSelector.vue'
import ModelSelector from '@/components/ModelSelector.vue'
import NetworkForm from '@/components/NetworkForm.vue'
import PortGrid from '@/components/PortGrid.vue'
import CiscoOptions from '@/components/CiscoOptions.vue'
import MikrotikOptions from '@/components/MikrotikOptions.vue'
import ConfigOutput from '@/components/ConfigOutput.vue'

const store = useConfigStore()
</script>
