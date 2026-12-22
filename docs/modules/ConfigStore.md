---
tags:
  - module
  - store
  - pinia
  - logic
aliases:
  - ConfigStore
  - configStore.js
created: 2026-08-17
status: active
last_updated: 2026-12-22
---

# ⚡ Module: `configStore.js` (Pinia State Store)

The `configStore.js` module is the single reactive source of truth for **NetConfig**. It manages device selection, network parameters, user options, input validation, port range optimization, and CLI script synthesis.

Return to [[Modules]] | Architecture [[Architecture]] | Hardware Data [[DevicesData]]

---

## 📊 State Schema & Variables

```javascript
// Located at: src/stores/configStore.js
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { DEVICES } from '@/data/devices'
```

### Reactive State References (`ref`)

| State Variable | Type | Default Value | Description |
| :--- | :--- | :--- | :--- |
| `brand` | `ref<string>` | `'cisco'` | Active vendor brand ID (`'cisco'` \| `'mikrotik'`) |
| `modelId` | `ref<string>` | `'c2960'` | Active device model ID |
| `ip` | `ref<string>` | `''` | Management IP address input |
| `mask` | `ref<string>` | `'255.255.255.0'` | Subnet mask input |
| `gateway` | `ref<string>` | `''` | Default gateway IP input |
| `hostname` | `ref<string>` | `''` | Device hostname (optional) |
| `dns` | `ref<string>` | `''` | DNS server IP (optional) |
| `password` | `ref<string>` | `''` | Enable/Admin secret password (optional) |
| `selectedPorts` | `ref<Array<string>>` | `[...]` | Selected port names (defaults to all ports of the current model) |
| `vlanId` | `ref<string>` | `'1'` | Cisco access VLAN ID |
| `portsProtected` | `ref<boolean>` | `false` | Cisco switchport protected flag |
| `uplinksAsAccess` | `ref<boolean>` | `true` | Cisco uplink access mode for selected ports. Resets when the device model changes. |
| `bridgeName` | `ref<string>` | `'bridge1'` | MikroTik bridge interface name |
| `mtServicePort` | `ref<string>` | `''` | MikroTik service port override |
| `useHorizon` | `ref<boolean>` | `false` | MikroTik bridge port horizon isolation flag |
| `useFastFwd` | `ref<boolean>` | `true` | MikroTik bridge fast-forward flag |
| `wirelessRole` | `ref<string>` | `'sector'` | MikroTik RB912 wireless role (`'sector'` \| `'link'`) |
| `wirelessLinkMode` | `ref<string>` | `'bridge'` | MikroTik RB912 PtP link mode (`'bridge'` \| `'station-wds'`) |
| `wirelessFrequency`| `ref<string>` | `'5225'` | MikroTik RB912 wireless frequency (MHz) |
| `wirelessScanList` | `ref<string>` | `'5000-6000'` | MikroTik RB912 wireless scan channel range |
| `errors` | `ref<Array<string>>` | `[]` | Validation error messages list |
| `configTabs` | `ref<Object>` | `{}` | Key-value map of generated CLI script tabs |

---

## ⚙️ Computed Properties

```javascript
const models = computed(() => DEVICES[brand.value])
const currentModel = computed(() => models.value.find((m) => m.id === modelId.value) || models.value[0])
const accessPorts = computed(() => currentModel.value.ports.filter((p) => !currentModel.value.uplinks.includes(p)))
const hasConfig = computed(() => Object.keys(configTabs.value).length > 0)
```

---

## 🧮 Critical Algorithms & Helper Methods

### 1. Cisco Port Range Collapsing (`collapseRanges`)
To prevent bloated configuration outputs, contiguous ports (e.g. `Gi1/0/1`, `Gi1/0/2`, `Gi1/0/3`) are parsed using regular expressions and grouped into single valid Cisco IOS `interface range` statements (e.g. `Gi1/0/1 - 3`):

```javascript
function collapseRanges(ports) {
  const groups = {}
  ports.forEach((p) => {
    const m = p.match(/^(.+\/)(\d+)$/) || p.match(/^([a-zA-Z]+)(\d+)$/)
    if (!m) return
    ;(groups[m[1]] = groups[m[1]] || []).push({ n: +m[2], full: p })
  })
  const out = []
  Object.entries(groups).forEach(([_, items]) => {
    items.sort((a, b) => a.n - b.n)
    let start = items[0], prev = items[0]
    for (let i = 1; i < items.length; i++) {
      if (items[i].n === prev.n + 1) {
        prev = items[i]
      } else {
        out.push(start === prev ? start.full : `${start.full} - ${prev.n}`)
        start = prev = items[i]
      }
    }
    out.push(start === prev ? start.full : `${start.full} - ${prev.n}`)
  })
  return out.length ? out : ports
}
```

### 2. Subnet Mask to CIDR Conversion (`maskToCIDR`)
Converts standard IPv4 dot-decimal subnet masks to CIDR prefix notation for MikroTik RouterOS interface address assignments (e.g., `255.255.255.0` -> `24`):

```javascript
function maskToCIDR(m) {
  return m.split('.').reduce(
    (acc, o) => acc + parseInt(o).toString(2).split('').filter((b) => b === '1').length,
    0
  )
}
```

### 3. Cisco IOS Configuration Synthesis (`generateCisco`)

The generator groups selected Cisco ports by configuration before collapsing contiguous interfaces into ranges.

| Ports | Generated commands |
| :--- | :--- |
| Regular access ports | `switchport mode access`, `switchport access vlan <id>`, and `switchport protected` when `portsProtected` is enabled |
| Uplinks with `uplinksAsAccess` off | `switchport mode trunk` |
| Uplinks with `uplinksAsAccess` on | `switchport mode access`, `switchport access vlan <id>`, and `no switchport protected` |

Each port block includes `no shutdown`. The **Main config** tab also sets up the management interface on the Access VLAN, the default gateway, and device login. The **Verify** tab shows commands to check VLANs, interface status, and gateway reachability. [Generator source](../../src/stores/configStore.js)

### 4. MikroTik RouterOS Configuration Synthesis (`generateMikroTik`)

Non-disconnecting setup runs first (optional identity/password, bridge, RB912 wireless parameters, IP/CIDR, default route, optional DNS). Bridge port additions run last inside a single background `:execute "..."` line so attaching the active management port does not cut off the paste.

| Target | Bridge port behavior |
| :--- | :--- |
| RB912 (`rb912`) | Adds `wlan1` and `ether1` with `horizon=none` using a `:foreach` + `[:toarray ...]` loop wrapped in `:do { ... } on-error={}` |
| Switches / routers | Groups `service` + uplinks (`horizon=none`) and access ports (`horizon=1` when `useHorizon` is enabled); uses a `:foreach` + `[:toarray ...]` loop for 2+ ports and a direct `:do { ... } on-error={}` for a single port |

The **Verify** tab prints wireless (RB912), bridge, bridge ports, IP address, route, and gateway ping commands. [Generator source](../../src/stores/configStore.js)

---

## 🔍 Validation Rules (`validate`)

1. **IP Format Regex (`isValidIPv4`)**: Validates that all 4 octets are integers between `0` and `255`.
2. **Contiguous Subnet Mask (`isValidSubnetMask`)**: Verifies that the subnet mask binary representation consists of contiguous `1` bits followed by `0` bits.
3. **Same-Subnet Check (`isSameSubnet`)**: Ensures the configured IP address and Default Gateway reside within the same subnet.
4. **VLAN Range Check (`isValidVlan`)**: For switches, ensures VLAN ID is an integer between `1` and `4094`.
5. **Bridge Name Check**: For MikroTik, rejects `bridgeName` containing whitespace or `"`, `$`, `\`, `;` so the `:execute` command string stays valid.
6. **Port Selection**: Ensures `selectedPorts.length > 0`.
7. Appends human-readable messages to `errors` array if any assertion fails.
