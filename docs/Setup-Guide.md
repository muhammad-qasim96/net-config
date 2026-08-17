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
last_updated: 2026-08-17
---

# 🛠️ Setup & Development Guide

This guide provides instructions for setting up **NetConfig** locally, troubleshooting common environment issues, building for production, and deploying to GitHub Pages.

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
git clone https://github.com/muhammad-qasim96/net-config.git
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
The application will launch locally at `http://localhost:5173/net-config/` (or the port specified by Vite).

> [!WARNING]
> **Windows PowerShell Script Execution Policy Error**:
> On Windows systems, running `npm run dev` directly in PowerShell may yield an `UnauthorizedAccess` error due to PowerShell script execution policies (`npm.ps1 cannot be loaded`).
>
> **Workaround 1**: Run commands using CMD prefix:
> ```powershell
> cmd /c npm run dev
> ```
> **Workaround 2**: Bypass policy in current session:
> ```powershell
> Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
> ```

---

## 🏗️ Production Build & Verification

### Compile Production Distribution
To compile and bundle minified assets into the `/dist` directory:
```bash
cmd /c npm run build
```

### Locally Preview Production Build
Serve the compiled distribution build to verify routing and static assets prior to deployment:
```bash
cmd /c npm run preview
```

---

## 🚀 Deployment Workflows

### Option A: Vercel Deployment (Root Domain - Recommended)
When hosting on Vercel (`https://your-domain.vercel.app/`):

1. **`vite.config.js` Base Path**:
   ```javascript
   export default defineConfig({
     plugins: [vue()],
     resolve: {
       alias: {
         '@': fileURLToPath(new URL('./src', import.meta.url))
       }
     },
     base: '/' // Serves at root domain for Vercel
   })
   ```

2. **SPA Rewrites (`vercel.json`)**:
   ```json
   {
     "rewrites": [
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   ```

3. **Deploy on Vercel**:
   - Connect repository `muhammad-qasim96/net-config` on [vercel.com](https://vercel.com).
   - Vercel automatically runs `npm run build` and serves `/dist`.

---

### Option B: Switch Back to GitHub Pages (Subdirectory Hosting)
If you ever want to switch back to GitHub Pages (`https://muhammad-qasim96.github.io/net-config/`):

1. **Change `vite.config.js`**:
   Change `base: '/'` back to `base: '/net-config/'`:
   ```javascript
   base: '/net-config/'
   ```

2. **Trigger Deployment**:
   ```bash
   cmd /c npm run deploy
   ```
   *(This builds `/dist` and publishes directly to the `gh-pages` branch).*
