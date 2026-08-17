---
tags:
  - tasks
  - roadmap
  - backlog
aliases:
  - Tasks
  - Roadmap
  - Task List
created: 2026-08-17
status: active
last_updated: 2026-08-17
---

# 📋 Tasks & Implementation Roadmap

This note tracks completed milestones, current backlog tasks, and future feature expansion plans for **NetConfig**.

Return to [[Index]] | View Architecture [[Architecture]] | Module Docs [[Modules]]

---

## 🟢 Completed Milestones (v1.0 Core Release)

- [x] **Core SPA Architecture Setup**
  - [x] Vue 3 + Pinia + Vue Router scaffold initialization.
  - [x] Custom dark theme palette (`#0A0F1E` background, `#00E5A0` accent, `#3B82F6` selection).
  - [x] Responsive 2-column generator interface layout in `HomeView.vue`.
- [x] **Device Specification Database**
  - [x] Cisco Catalyst switches (2960, 2960X, 3560, 3750, 4500) & ISR Router data models in `devices.js`.
  - [x] MikroTik devices (RB260GS, hEX RB750Gr3, hAP RB951Ui, CRS326-24G, CRS328-24P, RB4011) data models.
- [x] **Reactive State Store & Generation Logic**
  - [x] Implement Pinia `configStore.js` with reactive state.
  - [x] Build IP address, subnet mask, gateway, and port selection validation logic.
  - [x] Create `collapseRanges()` algorithm for Cisco `interface range` commands.
  - [x] Create CIDR mask conversion helper (`maskToCIDR()`).
  - [x] Implement Cisco IOS generator script (`generateCisco()`).
  - [x] Implement MikroTik RouterOS bridge script (`generateMikroTik()`).
- [x] **UI Components Layer**
  - [x] Brand vendor toggle component (`BrandSelector.vue`).
  - [x] Model picker grid component (`ModelSelector.vue`).
  - [x] Network parameters input form (`NetworkForm.vue`).
  - [x] Vendor option toggles (`CiscoOptions.vue` & `MikrotikOptions.vue`).
  - [x] Interactive port badge matrix with uplink highlights (`PortGrid.vue`).
  - [x] Syntax-highlighted CLI output terminal with clipboard copy and text file download (`ConfigOutput.vue`).
- [x] **CLI Script & Core Bug Fixes**
  - [x] Fix Cisco `collapseRanges()` multi-segment interface parsing (`Gi1/0/1 - 4`).
  - [x] Remove comment headers and inline comments from generated CLI outputs (Cisco & MikroTik).
  - [x] Fix Cisco ISR router L3 routed interface configuration path.
  - [x] Fix MikroTik empty string uplinks in `devices.js`.
  - [x] Implement strict contiguous subnet mask validation (`isValidSubnetMask`).
  - [x] Implement same-subnet validation between IP and default gateway.
  - [x] Add VLAN ID range validation (`1–4094`).
  - [x] Fix user password binding for Cisco console and VTY lines.
  - [x] Export vendor-native script extensions (`.cfg` for Cisco, `.rsc` for MikroTik).
  - [x] Fix relative favicon path in `index.html` for GitHub Pages.
  - [x] Improve `--text3` color contrast to satisfy WCAG AA standards.
- [x] **Documentation & Deployment**
  - [x] Configure Vite base path `/net-config/` and deployment script `npm run deploy`.
  - [x] Generate comprehensive Obsidian documentation vault in `/docs` and `GEMINI.md`.

---

## 🟡 High-Priority Backlog & Planned Enhancements (v2.0 Pro)

- [ ] **Interactive Visual Switch Rack (1U / 2U Hardware Visualizer)**
  - [ ] Build `SwitchRackView.vue` with realistic dark brushed metal panel texture, mounting ears, LEDs, and dual-row RJ45 stacked jacks.
  - [ ] Add SFP / SFP+ cage slots with metallic latch handles.
  - [ ] Support drag-box selection and `Shift`+click range selection on the rack canvas.
  - [ ] Add hover tooltips displaying port speed, mode, VLAN, and link status.
- [ ] **Floating Quick-Assign Action Toolbar**
  - [ ] Build `PortQuickToolbar.vue` floating bar over rack view when 1+ ports are selected.
  - [ ] Fast toggle for Access/Trunk mode, VLAN ID input, Protected mode, and Enable/Shutdown.
- [ ] **Deep Port Inspector Side Drawer**
  - [ ] Build `PortInspectorDrawer.vue` for per-port alias description, speed override, and live per-port CLI preview snippet.
- [ ] **Presets & Profile Management**
  - [ ] Build `PresetManager.vue` for saving switch configurations to `localStorage` and JSON export/import.
  - [ ] Include built-in templates (*Corporate Office 24P*, *CCTV Security*, *MikroTik Access Bridge*).
- [ ] **CLI Script & Diff Viewer Upgrades**
  - [ ] Export native vendor script extensions (`.cfg` for Cisco, `.rsc` for MikroTik).
  - [ ] Implement Configuration Diff Viewer tab comparing modified configuration against factory default switch states.

---

## 🔵 Future Expansion Backlog

- [ ] **Additional Hardware Vendors**
  - [ ] Juniper JunOS configuration generator (EX2300, EX3400, SRX300).
  - [ ] Huawei VRP configuration generator (S5720, S5735).
  - [ ] Ubiquiti EdgeOS / UniFi switch script export.
  - [ ] Aruba / HP ProCurve CLI generator.
- [ ] **Advanced Network Services**
  - [ ] OSPF / BGP Layer-3 Routing configuration builder.
  - [ ] Local DHCP Server pool & IP lease generator.
  - [ ] Spanning Tree (STP/RSTP/MSTP) & LACP Bonding / Trunking config.
  - [ ] Port Security & 802.1X Radius authentication options.
