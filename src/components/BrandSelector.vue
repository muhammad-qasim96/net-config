<template>
  <section class="card" aria-labelledby="brand-label">
    <div class="card-label" id="brand-label">
      <span class="step-badge">1</span>
      <span>Vendor Platform</span>
    </div>
    <div class="brand-grid" role="radiogroup" aria-label="Select vendor platform">
      <button
        v-for="b in brands"
        :key="b.id"
        class="brand-card"
        :class="[b.id, { active: store.brand === b.id }]"
        :aria-checked="store.brand === b.id"
        role="radio"
        @click="store.brand = b.id"
      >
        <div class="brand-icon-box">
          <svg
            v-if="b.id === 'cisco'"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M4 17V7" />
            <path d="M8 20V4" />
            <path d="M12 17V7" />
            <path d="M16 20V4" />
            <path d="M20 17V7" />
          </svg>
          <svg
            v-else
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <div class="brand-details">
          <span class="brand-name">{{ b.name }}</span>
          <span class="brand-desc">{{ b.desc }}</span>
        </div>
        <span class="active-indicator" v-if="store.brand === b.id">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      </button>
    </div>
  </section>
</template>

<script setup>
import { useConfigStore } from '@/stores/configStore'
const store = useConfigStore()

const brands = [
  {
    id: 'cisco',
    name: 'Cisco IOS',
    desc: 'Catalyst Switches'
  },
  {
    id: 'mikrotik',
    name: 'MikroTik',
    desc: 'RouterOS Bridge'
  }
]
</script>
