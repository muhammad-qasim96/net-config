---
tags:
  - hub
  - moc
  - documentation
aliases:
  - Index
  - Home
  - Dashboard
created: 2026-08-17
status: active
last_updated: 2026-08-17
---

# 🌐 NetConfig Documentation Hub (MOC)

Welcome to the **NetConfig** documentation vault. NetConfig is a modern, reactive web application built to generate paste-ready CLI configurations for enterprise network hardware, including **Cisco IOS** and **MikroTik RouterOS** switches and routers.

> [!TIP]
> **Obsidian Graph View Navigation**: All notes in this vault are interconnected using `[[Wikilinks]]`. Open the Obsidian Graph View (`Ctrl/Cmd + G`) to visually inspect system relationships.

---

## 🗺️ Navigation & Map of Content

```mermaid
graph TD
    Index["[[Index]] (MOC Hub)"]
    Arch["[[Architecture]]"]
    Setup["[[Setup-Guide]]"]
    Tasks["[[Tasks]]"]
    Modules["[[Modules]]"]

    Store["[[ConfigStore]]"]
    Devices["[[DevicesData]]"]
    UIComp["[[UIComponents]]"]

    Index --> Arch
    Index --> Setup
    Index --> Tasks
    Index --> Modules

    Modules --> Store
    Modules --> Devices
    Modules --> UIComp
```

### 📚 Core Documentation
* 🏗️ **[[Architecture]]**: Technology stack breakdown, reactivity flow, directory structure, and state flow.
* 🛠️ **[[Setup-Guide]]**: Step-by-step installation, script execution, build commands, and GitHub Pages deployment.
* 📋 **[[Tasks]]**: Active backlog, completed features, roadmap, and future enhancement plans.
* 🧩 **[[Modules]]**: Deep-dive component and store specifications.

### 📦 Key Sub-Modules
* ⚡ **[[ConfigStore]]**: Pinia state management store, input validation rules, and CLI generator engines (`generateCisco()`, `generateMikroTik()`).
* 🔌 **[[DevicesData]]**: Hardware device database schema for Cisco Catalyst switches/ISR routers and MikroTik RB/CRS devices.
* 🎨 **[[UIComponents]]**: Component hierarchy (`BrandSelector`, `ModelSelector`, `NetworkForm`, `PortGrid`, `ConfigOutput`, etc.).

---

## 🚀 Quick-Start Commands

| Action | Command | Purpose |
| :--- | :--- | :--- |
| **Install Dependencies** | `npm install` | Download and install required node modules |
| **Local Dev Server** | `npm run dev` | Launch local Vite server with hot module replacement (HMR) |
| **Build Bundle** | `npm run build` | Compile optimized production distribution to `/dist` |
| **Preview Build** | `npm run preview` | Serve production build locally for verification |
| **Deploy** | `npm run deploy` | Deploy compiled build to GitHub Pages via `gh-pages` |

> [!NOTE]
> For details on Windows PowerShell execution policy workarounds and deployment options, see the **[[Setup-Guide]]**.

---

## 🏷️ Key System Characteristics

* **Framework**: Vue 3 (Composition API with `<script setup>`)
* **State Management**: Pinia state store (`configStore.js`)
* **Routing**: Vue Router 4 (Single Page Application layout)
* **Build Tool**: Vite 5
* **Design Token System**: Vanilla CSS Variables (`Space Grotesk` & `IBM Plex Mono` typefaces)
