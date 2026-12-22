---
tags:
  - architecture
  - system-design
  - tech-stack
aliases:
  - Architecture
  - System Architecture
created: 2026-08-17
status: active
last_updated: 2026-12-22
---

# 🏗️ System Architecture & Design

The **NetConfig** application is engineered as a zero-backend, client-side single page application (SPA). All state transformations, input validation logic, port range calculations, and syntax generation happen reactively in browser memory via **Vue 3** and **Pinia**.

Return to [[Index]] | View [[Modules]] | Check [[Tasks]]

---

## 🧰 Technology Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Core Framework** | Vue 3 (Composition API) | `^3.4.0` | Reactive UI view layer and component composition |
| **State Store** | Pinia | `^2.1.0` | Centralized state store for device params & config logic |
| **Routing** | Vue Router | `^4.3.0` | SPA history routing (`/`) |
| **Build System** | Vite | `^5.0.0` | Lightning-fast HMR dev server and bundler |
| **Styling** | Vanilla CSS3 Variables | Native | Theme design tokens (`Space Grotesk`, `IBM Plex Mono`) |
| **Hosting** | Vercel | — | Serves the Vite build from `dist/` with a rewrite to `/index.html` for SPA routing |

---

## 🔄 Data & State Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant View as [[UIComponents]] (HomeView)
    participant Store as [[ConfigStore]] (Pinia)
    participant Data as [[DevicesData]] (devices.js)

    User->>View: Select Vendor (Cisco / MikroTik)
    View->>Store: Mutate `brand` ref
    Store->>Data: Read `DEVICES[brand]` models
    Store-->>View: Compute `currentModel` & default `accessPorts`

    User->>View: Input IP, Gateway, Subnet & Select Ports
    View->>Store: Update reactive refs (`ip`, `mask`, `selectedPorts`)

    opt Cisco uplink mode
        User->>View: Enable Use Uplinks as Access Ports
        View->>Store: Set `uplinksAsAccess` for Cisco configuration generation
    end

    User->>View: Click "Generate Configuration"
    View->>Store: Call `generate()`
    Store->>Store: Run `validate()`
    alt Validation Fails
        Store-->>View: Populate `errors[]` array
    else Validation Passes
        Store->>Store: Execute `generateCisco()` or `generateMikroTik()`
        Store->>Store: Calculate CIDR & collapse port ranges (`collapseRanges()`)
        Store-->>View: Populate `configTabs` object
        View-->>User: Render syntax-highlighted CLI commands tab view
    end
```

---

## 📁 Directory & File Organization

```text
netconfig/
├── docs/                         # Obsidian documentation vault
│   ├── modules/                  # Detailed module documentation notes
│   │   ├── ConfigStore.md
│   │   ├── DevicesData.md
│   │   └── UIComponents.md
│   ├── Architecture.md           # System architecture overview
│   ├── Index.md                  # Central Map of Content (MOC)
│   ├── Setup-Guide.md            # Local setup & deployment guide
│   └── Tasks.md                  # Roadmap & task tracking
├── public/                       # Static public assets (favicon, site icons)
├── src/                          # Application source code
│   ├── assets/
│   │   └── main.css              # Global CSS reset, design tokens & responsive rules
│   ├── components/               # Specialized Vue SFC UI components
│   │   ├── BrandSelector.vue     # Vendor brand selector (Cisco / MikroTik)
│   │   ├── ModelSelector.vue     # Device model picker
│   │   ├── NetworkForm.vue       # IP/Subnet/Gateway/DNS/Hostname input grid
│   │   ├── CiscoOptions.vue      # Access VLAN, port protection, and uplink access mode
│   │   ├── MikrotikOptions.vue   # MikroTik-specific parameters (Bridge Name, Horizon, FastFwd)
│   │   ├── PortGrid.vue          # Interactive Ethernet port selection matrix
│   │   └── ConfigOutput.vue      # Tabbed CLI script viewer & clipboard / file export
│   ├── data/
│   │   └── devices.js            # Hardcoded hardware specification database
│   ├── router/
│   │   └── index.js              # Vue Router history mode routing table
│   ├── stores/
│   │   └── configStore.js        # Primary Pinia configuration store & CLI algorithms
│   ├── views/
│   │   └── HomeView.vue          # Main 2-column generator interface layout
│   ├── App.vue                   # Root router view wrapper component
│   └── main.js                   # Application bootstrap entry point
├── tests/                        # Node test runner assertions
│   └── mikrotik.test.mjs         # MikroTik validation and generator checks
├── GEMINI.md                     # Antigravity project sync rules for Obsidian
├── package.json                  # Dependencies and npm scripts
├── vercel.json                   # SPA rewrite to /index.html
└── vite.config.js                # Vite build configuration with root base path '/'
```

---

## 💡 Key Architectural Patterns

> [!NOTE]
> **Single Source of Truth (`configStore.js`)**: All UI components are light presentation wrappers around the `[[ConfigStore]]`. Component state mutations directly update Pinia state, ensuring instant updates across dependent views.

> [!TIP]
> **Intelligent Interface Range Collapsing**: When configuring Cisco switches, the algorithm automatically collapses contiguous port selections (e.g. `Gi1/0/1`, `Gi1/0/2`, `Gi1/0/3`, `Gi1/0/4`) into optimized interface range strings (`interface range Gi1/0/1 - 4`) to reduce CLI command line count and conform to Cisco IOS best practices.
