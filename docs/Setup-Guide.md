---
tags:
  - setup
  - guide
  - deployment
  - development
aliases:
  - Setup Guide
  - Installation
  - Deployment
created: 2026-08-17
status: active
last_updated: 2026-12-01
---

# 🛠️ Setup & Development Guide

Use this guide to run **NetConfig** locally, preview a production build, and configure Vercel hosting.

Return to [[Index]] | System Architecture [[Architecture]] | Backlog [[Tasks]]

---

## 💻 Prerequisites

Ensure your development environment meets the following specifications:
* **Node.js**: `v18.0.0` or higher
* **npm**: `v9.0.0` or higher
* **Git**: Installed and configured

---

## 📥 Local Development Installation

### 1. Clone the Repository
```bash
git clone https://github.com/muhammad-qasim96/net-config.git netconfig
cd netconfig
```

### 2. Install Project Dependencies
```bash
npm install
```

### 3. Launch Local Development Server
```bash
npm run dev
```
Open `http://localhost:5173/` or use the URL printed by Vite.

> [!NOTE]
> If PowerShell blocks `npm.ps1`, use `npm.cmd` in its place, for example `npm.cmd run dev`.

---

## 🏗️ Production Build & Verification

### Compile Production Distribution
The build writes bundled assets to `dist/`.

```sh
npm run build
```

### Locally Preview Production Build
Run the preview after building and open the URL printed by Vite.

```sh
npm run preview
```

---

## 🚀 Vercel Hosting

Import the repository into Vercel and use these project settings.

| Setting | Value |
| :--- | :--- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

`vite.config.js` sets the base path to `/`. `vercel.json` rewrites requests to `/index.html` so Vue Router can handle navigation.
