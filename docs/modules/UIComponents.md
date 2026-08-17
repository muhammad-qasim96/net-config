---
tags:
  - components
  - vue
  - ui
  - layout
aliases:
  - UIComponents
  - Components
  - Vue Components
created: 2026-08-17
status: active
last_updated: 2026-08-17
---

# 🎨 Module: Vue UI Components & Views

This document provides a technical guide to all Vue Single File Components (SFCs) in **NetConfig**.

Return to [[Modules]] | State Store [[ConfigStore]] | System Architecture [[Architecture]]

---

## 🏛️ UI Component Overview

```mermaid
graph TD
    App["App.vue"]
    HomeView["HomeView.vue"]

    Brand["BrandSelector.vue"]
    Model["ModelSelector.vue"]
    NetForm["NetworkForm.vue"]
    CiscoOpt["CiscoOptions.vue"]
    MikOpt["MikrotikOptions.vue"]
    PortGrid["PortGrid.vue"]
    ConfigOut["ConfigOutput.vue"]

    App --> HomeView
    HomeView --> Brand
    HomeView --> Model
    HomeView --> NetForm
    HomeView --> CiscoOpt
    HomeView --> MikOpt
    HomeView --> PortGrid
    HomeView --> ConfigOut
```

---

## 📑 Component Reference Catalog

### 1. `HomeView.vue` (Main Layout View)
* **File**: `src/views/HomeView.vue`
* **Role**: Primary grid layout view. Combines the left-hand branding/navigation sidebar with a two-column configuration screen (`.left-col` for inputs, `.right-col` for port selection & CLI output).

### 2. `BrandSelector.vue` (Vendor Selector)
* **File**: `src/components/BrandSelector.vue`
* **Role**: Offers interactive buttons for selecting between **Cisco** and **MikroTik**.
* **Bindings**: Directly mutates `store.brand`.

### 3. `ModelSelector.vue` (Model Picker Grid)
* **File**: `src/components/ModelSelector.vue`
* **Role**: Renders a dynamic button grid of hardware models based on `store.models` (computed from `DEVICES[brand]`).
* **Bindings**: Binds button click to `store.modelId = m.id`. Displays `store.currentModel.desc`.

### 4. `NetworkForm.vue` (Network Parameters Form)
* **File**: `src/components/NetworkForm.vue`
* **Role**: Input fields for IP Address, Subnet Mask, Default Gateway, DNS Server (optional), Hostname (optional), and Admin Password (optional).
* **Bindings**: `v-model` bound to `store.ip`, `store.mask`, `store.gateway`, `store.dns`, `store.hostname`, `store.password`.

### 5. `CiscoOptions.vue` & `MikrotikOptions.vue` (Vendor-Specific Panels)
* **Files**: `src/components/CiscoOptions.vue` & `src/components/MikrotikOptions.vue`
* **Role**: Rendered conditionally (`v-if="store.brand === 'cisco'"` vs `v-else`).
  * **Cisco Options**: Service Port selector dropdown, Access VLAN ID input (`store.vlanId`), and Switchport Protected toggle (`store.portsProtected`).
  * **MikroTik Options**: Bridge Name input (`store.bridgeName`), Service Port selector (`store.mtServicePort`), Horizon isolation toggle (`store.useHorizon`), and Fast-Forward toggle (`store.useFastFwd`).

---

## ⚡ Interactive Components Deep-Dive

### 6. `PortGrid.vue` (Interactive Port Matrix)
* **File**: `src/components/PortGrid.vue`
* **Role**: Renders an interactive matrix of ethernet port chips (`.port-chip`).
* **Features**:
  * Visual distinction for access ports vs uplink ports (`.uplink` badge).
  * Selection controls (`All` / `None` buttons).
  * Real-time selection count (`selectedPorts.length / accessPorts.length`).
  * Short name formatting helper (`shortName(port)`):
    ```javascript
    function shortName(port) {
      return port
        .replace('GigabitEthernet', 'Gi')
        .replace('FastEthernet', 'Fa')
        .replace('TenGigabitEthernet', 'Te')
        .replace('sfp-sfpplus', 'SFP+')
    }
    ```

---

### 7. `ConfigOutput.vue` (Syntax-Highlighted CLI Terminal)
* **File**: `src/components/ConfigOutput.vue`
* **Role**: Tabbed terminal container displaying generated CLI script output (`Main config`, `Verify`).

#### Syntax Highlighting Classifier (`lineClass`)
```javascript
function lineClass(line) {
  if (line.startsWith('!') || line.startsWith('#')) return 'line-comment'
  if (/^(configure terminal|end|exit|write memory)/.test(line.trim())) return 'line-keyword'
  if (/^(interface|hostname|ip |\/ip |\/interface|\/system|\/user)/.test(line.trim())) return 'line-cmd'
  if (/^(line (vty|console))/.test(line.trim())) return 'line-cmd'
  if (/^vlan \d+/.test(line.trim())) return 'line-cmd'
  if (/^\s+(switchport|spanning-tree|no |description|password|login|name )/.test(line)) return 'line-sub'
  return ''
}
```

#### Clipboard Copy & TXT File Download
```javascript
function copyTab() {
  const lines = store.configTabs[activeTab.value] || []
  navigator.clipboard.writeText(lines.join('\n')).then(() => {
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  })
}

function downloadConfig() {
  const all = Object.entries(store.configTabs)
    .map(([tab, lines]) => `; ===== ${tab} =====\n` + lines.join('\n'))
    .join('\n\n')
  const blob = new Blob([all], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${store.currentModel.id}-config.txt`
  a.click()
  URL.revokeObjectURL(url)
}
```
