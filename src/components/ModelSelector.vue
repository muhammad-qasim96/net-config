<template>
  <section class="card" aria-labelledby="model-label">
    <div class="card-label" id="model-label">
      <span class="step-badge">2</span>
      <span>Hardware Model</span>
    </div>
    <div class="model-grid" role="radiogroup" aria-label="Select device model">
      <button
        v-for="m in store.models"
        :key="m.id"
        class="model-chip"
        :class="{ active: store.modelId === m.id }"
        :aria-checked="store.modelId === m.id"
        role="radio"
        @click="store.modelId = m.id"
      >
        <span class="chip-label">{{ m.name }}</span>
        <span class="chip-ports">{{ m.ports.length }}P</span>
      </button>
    </div>
    <div class="model-spec-bar">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
      <span class="model-spec-text mono">{{ store.currentModel?.desc || '' }}</span>
    </div>
  </section>
</template>

<script setup>
import { useConfigStore } from '@/stores/configStore'
const store = useConfigStore()
</script>
