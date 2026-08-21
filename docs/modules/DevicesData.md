---
tags:
  - data
  - hardware
  - schema
  - cisco
  - mikrotik
aliases:
  - DevicesData
  - devices.js
created: 2026-08-17
status: active
last_updated: 2026-08-21
---

# 🔌 Module: `devices.js` (Hardware Specification Catalog)

The `devices.js` module serves as the hardware catalog database for **NetConfig**. It defines device port configurations, default uplink assignments, interface naming conventions, and management interface defaults.

Return to [[Modules]] | State Store [[ConfigStore]] | UI Components [[UIComponents]]

---

## 📐 Data Schema Specification

Every device object in `DEVICES[brand]` adheres to the following structural schema:

| Property | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique identifier slug for the model (e.g. `'c2960x'`) |
| `name` | `string` | Yes | Human-readable display label (e.g. `'Catalyst 2960X'`) |
| `desc` | `string` | Yes | Hardware specification summary |
| `ports` | `Array<string>` | Yes | Full array of physical port interface names |
| `uplinks` | `Array<string>` | Yes | Subset of interface names designated as uplinks/trunks |
| `mgmtIface` | `string` | Cisco only | Interface name used for management IP configuration |

---

## 🏢 Cisco Device Catalog (`DEVICES.cisco`)

| ID | Model Name | Description | Port Count | Uplinks | Mgmt Interface |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `c2960` | Catalyst 2960 | 24x FastEthernet + 2x SFP | 26 | `Gi0/1`, `Gi0/2` | `Vlan1` |
| `c2960x` | Catalyst 2960X | 24x GigabitEthernet + 4x SFP | 28 | `Gi1/1/1` to `Gi1/1/4` | `Vlan1` |
| `c3560` | Catalyst 3560 | 24x GigabitEthernet + 4x SFP | 28 | `Gi0/25` to `Gi0/28` | `Vlan1` |
| `c3750` | Catalyst 3750 | 48x GigabitEthernet + 4x SFP | 52 | `Gi1/1/1` to `Gi1/1/4` | `Vlan1` |
| `c4500` | Catalyst 4500 | 48x GigabitEthernet + 4x 10G | 52 | `Te1/1` to `Te1/4` | `Vlan1` |
| `c4500x48` | Catalyst 4500-X (48P) | 48x 10G/1G SFP+/SFP (3-tier) | 48 | `GigabitEthernet1/1/45` to `48` | `Vlan1` |

### Code Implementation Example (Cisco Catalyst 2960X)
```javascript
{
  id: 'c2960x',
  name: 'Catalyst 2960X',
  desc: '24x GigabitEthernet + 4x SFP uplink',
  ports: [
    ...Array.from({ length: 24 }, (_, i) => `Gi1/0/${i + 1}`),
    'Gi1/1/1',
    'Gi1/1/2',
    'Gi1/1/3',
    'Gi1/1/4'
  ],
  uplinks: ['Gi1/1/1', 'Gi1/1/2', 'Gi1/1/3', 'Gi1/1/4'],
  mgmtIface: 'Vlan1'
}
```

---

## 📡 MikroTik Device Catalog (`DEVICES.mikrotik`)

| ID | Model Name | Description | Port Count | Uplink Ports |
| :--- | :--- | :--- | :--- | :--- |
| `rb260` | RB260GS | 5x GigabitEthernet | 5 | None |
| `rb912` | RB912 | 1x GigabitEthernet + 1x Wireless (wlan1) | 2 | None |
| `crs326` | CRS326-24G | 24x GigabitEthernet + 2x SFP+ | 26 | `sfp-sfpplus1`, `sfp-sfpplus2` |
| `crs328` | CRS328-24P | 24x PoE GigabitEthernet + 4x SFP+ | 28 | `sfp-sfpplus1` to `sfp-sfpplus4` |
| `rb4011` | RB4011 | 10x GigabitEthernet + 1x SFP+ | 11 | `sfp-sfpplus1` |

### Code Implementation Example (MikroTik CRS328-24P)
```javascript
{
  id: 'crs328',
  name: 'CRS328-24P',
  desc: '24x PoE GigabitEthernet + 4x SFP+',
  ports: [
    ...Array.from({ length: 24 }, (_, i) => `ether${i + 1}`),
    'sfp-sfpplus1',
    'sfp-sfpplus2',
    'sfp-sfpplus3',
    'sfp-sfpplus4'
  ],
  uplinks: ['sfp-sfpplus1', 'sfp-sfpplus2', 'sfp-sfpplus3', 'sfp-sfpplus4']
}
```
