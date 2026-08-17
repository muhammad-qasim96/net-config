---
tags:
  - modules
  - overview
  - components
aliases:
  - Modules
  - Module Catalog
created: 2026-08-17
status: active
last_updated: 2026-08-17
---

# 🧩 Module Architecture & Catalog

This directory contains specifications and technical reference notes for all core modules, state stores, UI components, and data schemas in **NetConfig**.

Return to [[Index]] | View [[Architecture]] | Check [[Tasks]]

---

## 🗂️ Module Categories

```mermaid
graph LR
    Modules["[[Modules]]"]
    Store["[[ConfigStore]]"]
    Devices["[[DevicesData]]"]
    UIComp["[[UIComponents]]"]

    Modules --> Store
    Modules --> Devices
    Modules --> UIComp
```

### 1. State Store Layer
* **[[ConfigStore]]**: The central Pinia state store managing device selection, network parameters, input validation, CIDR conversions, port range collapsing, and CLI synthesis engines for Cisco IOS & MikroTik RouterOS.

### 2. Data & Hardware Models Layer
* **[[DevicesData]]**: Hardware specification repository detailing available models, descriptions, port counts, uplink assignments, and management interface names for Cisco Catalyst and MikroTik RouterBOARD lines.

### 3. UI Component Layer
* **[[UIComponents]]**: Full documentation of Vue 3 SFC UI presentation components (`BrandSelector`, `ModelSelector`, `NetworkForm`, `CiscoOptions`, `MikrotikOptions`, `PortGrid`, `ConfigOutput`, and `HomeView`).

---

## 🔗 Module Quick Index

| Module Note | File Location | Primary Purpose |
| :--- | :--- | :--- |
| **[[ConfigStore]]** | `src/stores/configStore.js` | Pinia store & CLI command synthesis logic |
| **[[DevicesData]]** | `src/data/devices.js` | Hardware catalog & port specs database |
| **[[UIComponents]]** | `src/components/*` & `src/views/*` | Vue 3 Single File Components layout & controls |
