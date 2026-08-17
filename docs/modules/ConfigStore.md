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
last_updated: 2026-08-17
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
| `selectedPorts` | `ref<Array<string>>` | `[...]` | List of currently selected port names |
| `servicePort` | `ref<string>` | `''` | Cisco service port override |
| `vlanId` | `ref<string>` | `'1'` | Cisco access VLAN ID |
| `portsProtected` | `ref<boolean>` | `true` | Cisco switchport protected flag |
| `bridgeName` | `ref<string>` | `'bridge1'` | MikroTik bridge interface name |
| `mtServicePort` | `ref<string>` | `''` | MikroTik service port override |
| `useHorizon` | `ref<boolean>` | `true` | MikroTik bridge port horizon isolation flag |
| `useFastFwd` | `ref<boolean>` | `true` | MikroTik bridge fast-forward flag |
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
Outputs structured tabs containing pure configuration commands (`Main config`) and verification commands (`Verify`) with no comment markers:

```javascript
function generateCisco() {
  const model = currentModel.value
  const mgmt = model.mgmtIface || 'Vlan1'
  const vlan = vlanId.value || '1'
  const lines = []

  lines.push('configure terminal')
  if (hostname.value) lines.push(`hostname ${hostname.value}`)
  if (password.value) lines.push(`enable secret ${password.value}`)

  if (vlan !== '1') {
    lines.push(`vlan ${vlan}`)
    lines.push(`  name VLAN_${vlan}`)
    lines.push('exit')
  }

  const accessPortsToConfig = selectedPorts.value.filter((p) => p !== servicePort.value)
  if (accessPortsToConfig.length > 0) {
    const ranges = collapseRanges(accessPortsToConfig)
    ranges.forEach((r) => {
      const cmd = r.includes(' - ') ? `interface range ${r}` : `interface ${r}`
      lines.push(cmd)
      lines.push('  switchport mode access')
      lines.push(`  switchport access vlan ${vlan}`)
      if (portsProtected.value) lines.push('  switchport protected')
      lines.push('  no shutdown')
      lines.push('exit')
    })
  }

  lines.push(`interface ${mgmt}`)
  lines.push(`  ip address ${ip.value} ${mask.value}`)
  lines.push('  no shutdown')
  lines.push('exit')
  lines.push(`ip default-gateway ${gateway.value}`)
  if (dns.value) lines.push(`ip name-server ${dns.value}`)

  lines.push('line console 0')
  lines.push(`  password ${password.value || 'cisco'}`)
  lines.push('  login')
  lines.push('exit')
  lines.push('line vty 0 4')
  lines.push(`  password ${password.value || 'cisco'}`)
  lines.push('  login')
  lines.push('exit')
  lines.push('end')
  lines.push('write memory')

  return {
    'Main config': lines,
    Verify: [
      'show vlan brief',
      `show interface ${mgmt}`,
      'show interfaces status',
      `ping ${gateway.value}`
    ]
  }
}
```

---

## 🔍 Validation Rules (`validate`)

1. **IP Format Regex (`isValidIPv4`)**: Validates that all 4 octets are integers between `0` and `255`.
2. **Contiguous Subnet Mask (`isValidSubnetMask`)**: Verifies that the subnet mask binary representation consists of contiguous `1` bits followed by `0` bits.
3. **Same-Subnet Check (`isSameSubnet`)**: Ensures the configured IP address and Default Gateway reside within the same subnet.
4. **VLAN Range Check (`isValidVlan`)**: For switches, ensures VLAN ID is an integer between `1` and `4094`.
5. **Port Selection**: Ensures `selectedPorts.length > 0`.
6. Appends human-readable messages to `errors` array if any assertion fails.
