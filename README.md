# NetConfig

NetConfig generates paste-ready CLI configurations for Cisco IOS and MikroTik RouterOS in the browser. Select a device model, enter its network settings, and choose which ports to configure.

- Set management IP, subnet mask, gateway, and optional DNS and hostname.
- Configure Cisco VLAN and port options, or MikroTik bridge and RB912 wireless options.
- View configuration and verification commands in separate tabs. Copy the active tab or download it as a Cisco `.cfg` or MikroTik `.rsc` file.

## Run locally

Requires Node.js 18 or later and npm 9 or later. Run these commands from the project directory.

```sh
npm install
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) or use the URL printed by Vite.

## Build and preview

```sh
npm run build
npm run preview
```

NetConfig uses Vue 3, Pinia, Vue Router, and Vite. See the [setup guide](docs/Setup-Guide.md) for Windows and Vercel setup, the [architecture notes](docs/Architecture.md) for the application structure, and the [roadmap](docs/Tasks.md) for planned work. The [documentation index](docs/Index.md) links to the Obsidian vault notes.
