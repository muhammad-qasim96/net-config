import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { DEVICES } from '@/data/devices'

export const useConfigStore = defineStore('config', () => {
  // ── Device selection ──────────────────────────────────
  const brand = ref('cisco')
  const modelId = ref('c2960')

  const models = computed(() => DEVICES[brand.value])
  const currentModel = computed(
    () => models.value.find((m) => m.id === modelId.value) || models.value[0]
  )
  const accessPorts = computed(() =>
    currentModel.value.ports.filter((p) => !currentModel.value.uplinks.includes(p))
  )

  // ── Network params ────────────────────────────────────
  const ip = ref('')
  const mask = ref('255.255.255.0')
  const gateway = ref('')
  const hostname = ref('')
  const dns = ref('')
  const password = ref('')

  // ── Port selection ────────────────────────────────────
  const selectedPorts = ref([])

  // ── Cisco options ─────────────────────────────────────
  const vlanId = ref('1')
  const portsProtected = ref(false)
  const uplinksAsAccess = ref(false)

  // ── MikroTik options ──────────────────────────────────
  const bridgeName = ref('bridge1')
  const mtServicePort = ref('')
  const useHorizon = ref(false)
  const useFastFwd = ref(true)
  const wirelessRole = ref('sector') // 'sector' | 'link'
  const wirelessLinkMode = ref('bridge') // 'bridge' | 'station-wds'
  const wirelessFrequency = ref('5225')
  const wirelessScanList = ref('5000-6000')

  // ── Watchers ──────────────────────────────────────────
  watch(brand, () => {
    modelId.value = DEVICES[brand.value][0].id
  })

  watch(
    currentModel,
    (model) => {
      selectedPorts.value = [...accessPorts.value]
      mtServicePort.value = ''
      uplinksAsAccess.value = false
    },
    { immediate: true }
  )

  // ── Port helpers ──────────────────────────────────────
  function togglePort(port) {
    const idx = selectedPorts.value.indexOf(port)
    if (idx >= 0) selectedPorts.value.splice(idx, 1)
    else selectedPorts.value.push(port)
  }

  function selectAll() {
    selectedPorts.value = [...currentModel.value.ports]
  }

  function selectAccessOnly() {
    selectedPorts.value = [...accessPorts.value]
  }

  function selectUplinksOnly() {
    selectedPorts.value = currentModel.value.ports.filter((p) =>
      currentModel.value.uplinks.includes(p)
    )
  }

  function clearAll() {
    selectedPorts.value = []
  }

  function isSelected(port) {
    return selectedPorts.value.includes(port)
  }

  function isUplink(port) {
    return currentModel.value.uplinks.includes(port)
  }

  // ── Validation ────────────────────────────────────────
  const errors = ref([])

  function isValidIPv4(v) {
    const ipRe = /^(\d{1,3}\.){3}\d{1,3}$/
    return ipRe.test(v) && v.split('.').every((n) => +n >= 0 && +n <= 255)
  }

  function isValidSubnetMask(m) {
    if (!isValidIPv4(m)) return false
    const octets = m.split('.').map(Number)
    const bin = octets.map((o) => o.toString(2).padStart(8, '0')).join('')
    return /^1+0*$/.test(bin) && bin.includes('1')
  }

  function isSameSubnet(ipStr, gwStr, maskStr) {
    if (!isValidIPv4(ipStr) || !isValidIPv4(gwStr) || !isValidSubnetMask(maskStr)) return true
    const ipOctets = ipStr.split('.').map(Number)
    const gwOctets = gwStr.split('.').map(Number)
    const maskOctets = maskStr.split('.').map(Number)
    for (let i = 0; i < 4; i++) {
      if ((ipOctets[i] & maskOctets[i]) !== (gwOctets[i] & maskOctets[i])) {
        return false
      }
    }
    return true
  }

  function isValidVlan(v) {
    if (!v) return true
    const n = Number(v)
    return Number.isInteger(n) && n >= 1 && n <= 4094
  }

  function validate() {
    errors.value = []

    if (!isValidIPv4(ip.value)) errors.value.push('Enter a valid IP address.')
    if (!isValidSubnetMask(mask.value)) errors.value.push('Enter a valid contiguous subnet mask.')
    if (!isValidIPv4(gateway.value)) errors.value.push('Enter a valid default gateway.')
    if (dns.value && !isValidIPv4(dns.value)) errors.value.push('Enter a valid DNS server IP address.')

    if (isValidIPv4(ip.value) && isValidIPv4(gateway.value) && isValidSubnetMask(mask.value)) {
      if (!isSameSubnet(ip.value, gateway.value, mask.value)) {
        errors.value.push('IP address and Default Gateway must be in the same subnet.')
      }
    }

    if (brand.value === 'cisco') {
      if (!isValidVlan(vlanId.value)) {
        errors.value.push('VLAN ID must be an integer between 1 and 4094.')
      }
    } else if (bridgeName.value && /[\s"$\\;]/.test(bridgeName.value)) {
      errors.value.push('Bridge name cannot contain spaces or ", $, \\, ; characters.')
    }

    if (selectedPorts.value.length === 0) errors.value.push('Select at least one port.')

    return errors.value.length === 0
  }

  // ── Config generation ─────────────────────────────────
  const configTabs = ref({})
  const hasConfig = computed(() => Object.keys(configTabs.value).length > 0)

  function generate() {
    if (!validate()) return
    configTabs.value = brand.value === 'cisco' ? generateCisco() : generateMikroTik()
  }

  function maskToCIDR(m) {
    return m.split('.').reduce(
      (acc, o) =>
        acc +
        parseInt(o)
          .toString(2)
          .split('')
          .filter((b) => b === '1').length,
      0
    )
  }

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
      let start = items[0],
        prev = items[0]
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

  function generateCisco() {
    const model = currentModel.value
    const vlan = vlanId.value || '1'
    const mgmt = `vlan ${vlan}`
    const lines = []

    lines.push('configure terminal')
    if (hostname.value) lines.push(`hostname ${hostname.value}`)
    if (password.value) lines.push(`enable secret ${password.value}`)

    if (vlan !== '1') {
      lines.push(`vlan ${vlan}`)
      lines.push(`  name VLAN_${vlan}`)
      lines.push('exit')
    }

    // Access ports
    const accessPortsToConfig = selectedPorts.value.filter((p) => !model.uplinks.includes(p))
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

    // Uplink ports
    const uplinkPortsToConfig = selectedPorts.value.filter((p) => model.uplinks.includes(p))
    if (uplinkPortsToConfig.length > 0) {
      const ranges = collapseRanges(uplinkPortsToConfig)
      ranges.forEach((r) => {
        const cmd = r.includes(' - ') ? `interface range ${r}` : `interface ${r}`
        lines.push(cmd)
        if (uplinksAsAccess.value) {
          lines.push('  switchport mode access')
          lines.push(`  switchport access vlan ${vlan}`)
          lines.push('  no switchport protected')
        } else {
          lines.push('  switchport mode trunk')
        }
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

  function generateMikroTik() {
    const cidr = maskToCIDR(mask.value)
    const bridge = bridgeName.value || 'bridge1'
    const service = mtServicePort.value
    const lines = []
    const addBridgeGroup = (ports, horizon) => {
      if (ports.length === 1) {
        return `:do { /interface bridge port add bridge=${bridge} interface=${ports[0]} ${horizon} } on-error={}`
      }
      return `:foreach p in=[:toarray \\"${ports.join(',')}\\"] do={ :do { /interface bridge port add bridge=${bridge} interface=\\$p ${horizon} } on-error={} }`
    }

    if (hostname.value) lines.push(`/system identity set name=${hostname.value}`)
    if (password.value) lines.push(`/user set [find name=admin] password="${password.value}"`)

    if (currentModel.value.id === 'rb912') {
      // 1. Configure Bridge
      lines.push(`/interface bridge add name=${bridge} fast-forward=no`)

      // 2. Wireless Configuration
      const freq = wirelessFrequency.value || '5225'
      const scanList = wirelessScanList.value || '5000-6000'

      if (wirelessRole.value === 'sector') {
        lines.push(
          `/interface wireless set wlan1 disabled=no mode=ap-bridge band=5ghz-a/n channel-width=20mhz frequency=${freq} scan-list=${scanList} wireless-protocol=802.11 frequency-mode=superchannel ht-txchains=0,1 ht-rxchains=0,1 wds-mode=dynamic wds-default-bridge=${bridge}`
        )
      } else {
        const linkMode = wirelessLinkMode.value || 'bridge'
        lines.push(
          `/interface wireless set wlan1 disabled=no mode=${linkMode} band=5ghz-a/n channel-width=20/40mhz-Ce frequency=${freq} scan-list=${scanList} wireless-protocol=nv2-nstreme frequency-mode=superchannel ht-txchains=0,1 ht-rxchains=0,1 wds-mode=dynamic wds-default-bridge=${bridge}`
        )
      }

      // 3. IP & Gateway & DNS
      lines.push(`/ip address add address=${ip.value}/${cidr} interface=${bridge}`)
      lines.push(`/ip route add gateway=${gateway.value}`)
      if (dns.value) lines.push(`/ip dns set servers=${dns.value} allow-remote-requests=yes`)

      // Run bridge port adds last in a background job so adding the active port does not cut off the paste
      lines.push(`:execute "${addBridgeGroup(['wlan1', 'ether1'], 'horizon=none')}"`)

      return {
        'Main config': lines,
        Verify: [
          '/interface wireless print',
          '/interface bridge print',
          '/interface bridge port print',
          '/ip address print',
          '/ip route print',
          `/tool ping ${gateway.value} count=3`
        ]
      }
    }

    lines.push(
      `/interface bridge add name=${bridge} fast-forward=${useFastFwd.value ? 'yes' : 'no'}`
    )
    lines.push(`/ip address add address=${ip.value}/${cidr} interface=${bridge}`)
    lines.push(`/ip route add gateway=${gateway.value}`)
    if (dns.value) lines.push(`/ip dns set servers=${dns.value} allow-remote-requests=yes`)

    const nonePorts = service ? [service] : []
    const horizonPorts = []
    selectedPorts.value
      .filter((p) => p !== service)
      .forEach((p) => {
        if (!currentModel.value.uplinks.includes(p) && useHorizon.value) horizonPorts.push(p)
        else nonePorts.push(p)
      })
    const portCmds = []
    if (nonePorts.length) portCmds.push(addBridgeGroup(nonePorts, 'horizon=none'))
    if (horizonPorts.length) portCmds.push(addBridgeGroup(horizonPorts, 'horizon=1'))
    if (portCmds.length > 0) {
      // Run bridge port adds last in a background job so adding the active port does not cut off the paste
      lines.push(`:execute "${portCmds.join('; ')}"`)
    }

    return {
      'Main config': lines,
      Verify: [
        '/interface bridge print',
        '/interface bridge port print',
        '/ip address print',
        '/ip route print',
        `/tool ping ${gateway.value} count=3`
      ]
    }
  }

  return {
    brand,
    modelId,
    models,
    currentModel,
    accessPorts,
    ip,
    mask,
    gateway,
    hostname,
    dns,
    password,
    selectedPorts,
    portsProtected,
    uplinksAsAccess,
    vlanId,
    bridgeName,
    mtServicePort,
    useHorizon,
    useFastFwd,
    wirelessRole,
    wirelessLinkMode,
    wirelessFrequency,
    wirelessScanList,
    errors,
    configTabs,
    hasConfig,
    togglePort,
    selectAll,
    selectAccessOnly,
    selectUplinksOnly,
    clearAll,
    isSelected,
    isUplink,
    generate
  }
})

