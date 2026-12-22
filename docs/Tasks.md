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
last_updated: 2026-12-22
---

# 📋 Tasks & Implementation Roadmap

This note tracks completed milestones, current backlog tasks, and future feature expansion plans for **NetConfig**.

Return to [[Index]] | View Architecture [[Architecture]] | Module Docs [[Modules]]

---

## 🟢 Completed Milestones (v1.5 Release)

- [x] **Default All Ports & Uplink Access Mode (v1.5.6)**
  - [x] Select all device ports by default on load and model switch, and default Cisco `uplinksAsAccess` to `true`.
- [x] **Default Isolation Toggles Off (v1.5.5)**
  - [x] Default Cisco `portsProtected` (`switchport protected`) and MikroTik `useHorizon` (`horizon=1`) to `false`.
- [x] **MikroTik Bridge Validation, Compact Loop & Tests (v1.5.4)**
  - [x] Validate MikroTik `bridgeName` against spaces and RouterOS string/command characters (`"`, `$`, `\`, `;`).
  - [x] Compact multi-port `:execute` output with `:foreach` + `[:toarray ...]` grouped by horizon.
  - [x] Add `tests/mikrotik.test.mjs` (`npm test`) and deduplicate `generateMikroTik()` in [[ConfigStore]].
- [x] **MikroTik Bridge Port Error Isolation (v1.5.3)**
  - [x] Wrap each bridge port `add` inside `:execute` with `:do { ... } on-error={}` so already-bridged ports do not abort remaining port additions.
- [x] **MikroTik Paste Disconnect Fix (v1.5.2)**
  - [x] Run MikroTik IP, route, DNS, and RB912 wireless setup before attaching bridge ports, and wrap bridge port additions in a background `:execute` job.
  - [x] Append a trailing newline when copying or exporting CLI output so the final command executes on paste.
- [x] **Cisco Options Cleanup (v1.5.1)**
  - [x] Remove the Cisco Service Port override. Use the uplink access switch for unprotected uplinks.
- [x] **Cisco Uplinks as Access Ports (v1.5.0)**
  - [x] Add a Cisco-only switch that applies the Access VLAN to selected uplinks and clears switchport protection.
  - [x] Document the control in [[UIComponents]] and its generator behavior in [[ConfigStore]].

## 🟢 Completed Milestones (v1.4 Release)

- [x] **Scrollbar De-duplication & Unified Workspace Flow (v1.4.4)**
  - [x] Eliminate nested vertical scrollbar in `.terminal-content` and delegate vertical scrolling cleanly to workspace `.app-main`.
  - [x] Retain horizontal-only code scrolling in `.code-area` to prevent double scrollbars.
- [x] **Terminal Output Vertical Scroll & Alignment Fix (v1.4.3)**
  - [x] Fix line number gutter and code line height synchronization (`height: 1.6em; line-height: 1.6`).
  - [x] Ensure full vertical scrolling on `.terminal-content` without bottom line truncation.
  - [x] Add generous bottom padding to `.code-area` and `.gutter` to clear horizontal scrollbars.
- [x] **Cisco Catalyst 4500-X 48P Model Upgrade (v1.4.2)**
  - [x] Update Cisco Catalyst 4500-X model from 32P to 48P (`GigabitEthernet1/1/1` – `48`) with uplinks `GigabitEthernet1/1/45` – `48` in `devices.js`.
  - [x] Update documentation in `DevicesData.md`.
- [x] **Terminal Output Horizontal Scroll Isolation (v1.4.1)**
  - [x] Contain grid and page layout with `min-width: 0`, `minmax(0, 1fr)`, and `overflow-x: hidden`.
  - [x] Isolate horizontal scrolling to terminal `.code-area` with custom styled scrollbars.
- [x] **MikroTik RB912 Wireless & Bridge Integration (v1.4.0)**
  - [x] Add MikroTik RB912 (`1x ether1 + 1x wlan1`) model to `devices.js`.
  - [x] Create dedicated conditional wireless parameters UI in `MikrotikOptions.vue` (Sector AP Bridge vs PtP Link Station-WDS / Bridge).
  - [x] Implement RB912 wireless CLI script generation in `configStore.js`.
  - [x] Update documentation in `DevicesData.md`, `ConfigStore.md`, and `Tasks.md`.
- [x] **Cisco Catalyst 4500-X 32P Addition (v1.3.0)**
  - [x] Add Cisco Catalyst 4500-X 32-port model with 3-tier interface naming (`GigabitEthernet1/1/1` – `32`) and uplinks to `devices.js`.
  - [x] Update documentation in `DevicesData.md`.
- [x] **Device Catalog Optimization (v1.2.0)**
  - [x] Remove legacy router/wireless devices from MikroTik catalog (`hEX (RB750Gr3)` and `hAP (RB951Ui)`).
  - [x] Integrate version synchronization rule into `GEMINI.md`.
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
  - [x] Set the Vite base path to `/` and configure SPA rewrites in `vercel.json`.
  - [x] Generate comprehensive Obsidian documentation vault in `/docs` and `GEMINI.md`.

---

## 🟡 High-Priority Backlog & Planned Enhancements (v2.0 Pro)

- [x] **Modern Developer Studio UI Overhaul (UI/UX Pro Max)**
  - [x] Refine midnight slate palette (`#0A0F1D`, `#11192C`, `#1E2D4A`) with WCAG AA compliance.
  - [x] Add input field SVG icons and Show/Hide password toggle button.
  - [x] Enhance port chips with amber uplink tags (`UL`), blue selection glow, and batch selection (`All`, `Access`, `Uplinks`, `None`).
  - [x] Implement macOS-style terminal chrome with line numbers gutter and ripple copy button.
- [ ] **Floating Quick-Assign Action Toolbar**
  - [ ] Build `PortQuickToolbar.vue` floating bar over rack view when 1+ ports are selected.
  - [ ] Fast toggle for Access/Trunk mode, VLAN ID input, Protected mode, and Enable/Shutdown.
- [ ] **Deep Port Inspector Side Drawer**
  - [ ] Build `PortInspectorDrawer.vue` for per-port alias description, speed override, and live per-port CLI preview snippet.
- [ ] **Presets & Profile Management**
  - [ ] Build `PresetManager.vue` for saving switch configurations to `localStorage` and JSON export/import.
  - [ ] Include built-in templates (*Corporate Office 24P*, *CCTV Security*, *MikroTik Access Bridge*).
- [ ] **Configuration Diff Viewer** compares generated configurations with factory-default switch configurations.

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
