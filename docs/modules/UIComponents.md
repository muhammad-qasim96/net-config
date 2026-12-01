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
last_updated: 2026-12-01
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
  * **Cisco Options**: Access VLAN ID input (`store.vlanId`), Switchport Protected toggle (`store.portsProtected`), and uplink access mode (`store.uplinksAsAccess`).
    * Enable **Use Uplinks as Access Ports**, select individual uplinks or use **Uplinks** in Port Selection, then select **Generate Configuration**. Selected uplinks use the Access VLAN with switchport protection off. The option defaults to off and resets when the device model changes.
  * **MikroTik Options**: Bridge Name input (`store.bridgeName`), Service Port selector (`store.mtServicePort`), Horizon isolation toggle (`store.useHorizon`), and Fast-Forward toggle (`store.useFastFwd`).

---

### 6. `PortGrid.vue` (Interactive Port Matrix)
* **File**: `src/components/PortGrid.vue`
* **Role**: Renders an interactive matrix of ethernet port chips (`.port-chip`).
* **Features**:
  * Visual distinction for access ports vs uplink ports (`.uplink` badge with amber glow).
  * The Cisco uplink legend shows **Uplink / Unprotected Access** while the uplink access switch is enabled.
  * Quick batch selection controls (`All`, `Access`, `Uplinks`, `None`).
  * Real-time selection count (`selectedPorts.length / totalPorts.length`).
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

### 7. `ConfigOutput.vue` (Modern Developer Terminal Window)
* **File**: `src/components/ConfigOutput.vue`
* **Role**: Tabbed developer terminal container displaying generated CLI script output (`Main config`, `Verify`).
* **Features**:
  * Window chrome header with macOS-style control dots (🔴 🟡 🟢).
  * Line number gutter (`.gutter`) for accurate command referencing.
  * Vendor-native file export (`.cfg` for Cisco Catalyst, `.rsc` for MikroTik RouterOS).
  * Instant clipboard copy with animated visual state confirmation (`Copied!`).
