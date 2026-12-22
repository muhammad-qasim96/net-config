<template>
  <section class="card output-terminal" aria-labelledby="cli-output-heading">
    <!-- Header Window Chrome -->
    <div class="terminal-header">
      <div class="header-left">
        <div class="window-dots" aria-hidden="true">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <div class="terminal-title" id="cli-output-heading">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="4 17 10 11 4 5" />
            <line x1="12" y1="19" x2="20" y2="19" />
          </svg>
          <span class="mono">{{ store.currentModel?.name || '' }} — CLI Configuration</span>
        </div>
      </div>

      <div class="header-actions">
        <button type="button" class="term-btn export" :title="`Export .${ext} file`" @click="downloadConfig()">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>Export .{{ ext }}</span>
        </button>
        <button
          type="button"
          class="term-btn copy"
          :class="{ copied }"
          title="Copy active tab to clipboard"
          @click="copyTab()"
        >
          <svg v-if="!copied" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          <svg v-else width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{{ copied ? 'Copied!' : 'Copy' }}</span>
        </button>
      </div>
    </div>

    <!-- Tab Bar -->
    <div class="terminal-tab-bar" role="tablist" aria-label="Output Tabs">
      <button
        v-for="(_, tab) in store.configTabs"
        :key="tab"
        type="button"
        class="tab-item"
        :class="{ active: activeTab === tab }"
        role="tab"
        :aria-selected="activeTab === tab"
        @click="activeTab = tab"
      >
        <span class="tab-dot"></span>
        <span>{{ tab }}</span>
        <span class="tab-count mono">({{ store.configTabs[tab].length }} lines)</span>
      </button>
    </div>

    <!-- Code Viewer with Line Gutter -->
    <div class="terminal-content">
      <div class="gutter" aria-hidden="true">
        <span v-for="(_, idx) in store.configTabs[activeTab]" :key="idx" class="gutter-num mono">
          {{ idx + 1 }}
        </span>
      </div>
      <div class="code-area">
        <pre class="code-stream"><span
          v-for="(line, i) in store.configTabs[activeTab]"
          :key="i"
          class="code-line mono"
          :class="lineClass(line)"
        >{{ line || ' ' }}</span></pre>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const store = useConfigStore()
const activeTab = ref('')
const copied = ref(false)

const ext = computed(() => (store.brand === 'cisco' ? 'cfg' : 'rsc'))

watch(
  () => store.configTabs,
  (tabs) => {
    activeTab.value = Object.keys(tabs)[0] || ''
  },
  { immediate: true, deep: true }
)

function lineClass(line) {
  const trimmed = line.trim()
  if (trimmed.startsWith('!') || trimmed.startsWith('#')) return 'line-comment'
  if (/^(configure terminal|end|exit|write memory)/.test(trimmed)) return 'line-keyword'
  if (/^(interface|hostname|ip |\/ip |\/interface|\/system|\/user|:execute )/.test(trimmed)) return 'line-cmd'
  if (/^(line (vty|console))/.test(trimmed)) return 'line-cmd'
  if (/^vlan \d+/.test(trimmed)) return 'line-cmd'
  if (/^\s*(switchport|spanning-tree|no |description|password|login|name |horizon=|fast-forward=)/.test(line))
    return 'line-sub'
  return ''
}

function copyTab() {
  const lines = store.configTabs[activeTab.value] || []
  const text = lines.length ? `${lines.join('\n')}\n` : ''
  navigator.clipboard.writeText(text).then(() => {
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  })
}

function downloadConfig() {
  const lines = store.configTabs[activeTab.value] || []
  const content = lines.length ? `${lines.join('\n')}\n` : ''
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${store.hostname || store.currentModel.id}-config.${ext.value}`
  a.click()
  URL.revokeObjectURL(url)
}
</script>
