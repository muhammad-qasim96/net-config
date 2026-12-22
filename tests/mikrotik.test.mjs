import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'
import { createServer } from 'vite'

let server
let createPinia
let setActivePinia
let useConfigStore

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
  ;({ createPinia, setActivePinia } = await server.ssrLoadModule('pinia'))
  ;({ useConfigStore } = await server.ssrLoadModule('/src/stores/configStore.js'))
})

after(async () => {
  await server?.close()
})

async function createMikroTikStore(modelId = 'rb912') {
  const pinia = createPinia()
  setActivePinia(pinia)
  const store = useConfigStore(pinia)
  store.brand = 'mikrotik'
  await Promise.resolve()
  store.modelId = modelId
  await Promise.resolve()
  store.ip = '192.168.10.2'
  store.mask = '255.255.255.0'
  store.gateway = '192.168.10.1'
  store.dns = '8.8.8.8'
  store.hostname = 'ap1'
  return store
}

describe('generateMikroTik', () => {
  it('validates bridgeName against spaces and RouterOS special characters', async () => {
    const store = await createMikroTikStore('crs328')

    for (const bad of ['Main Bridge', 'br"1', 'br$1', 'br\\1', 'br;1']) {
      store.bridgeName = bad
      store.generate()
      assert.ok(
        store.errors.some((e) => e.includes('Bridge name')),
        `expected validation error for ${JSON.stringify(bad)}`
      )
    }

    for (const good of ['bridge1', 'br-lan', '']) {
      store.bridgeName = good
      store.generate()
      assert.deepEqual(store.errors, [], `expected no errors for ${JSON.stringify(good)}`)
    }
  })

  it('orders RB912 wireless and IP setup before background :execute port loop', async () => {
    const store = await createMikroTikStore('rb912')
    store.selectAll()

    for (const [role, linkMode, modePattern] of [
      ['sector', 'bridge', /mode=ap-bridge /],
      ['link', 'station-wds', /mode=station-wds /]
    ]) {
      store.wirelessRole = role
      store.wirelessLinkMode = linkMode
      store.generate()
      const lines = store.configTabs['Main config']
      assert.equal(lines[0], '/system identity set name=ap1')
      assert.equal(lines[1], '/interface bridge add name=bridge1 fast-forward=no')
      assert.match(lines[2], /^\/interface wireless set wlan1 disabled=no /)
      assert.match(lines[2], modePattern)
      assert.equal(lines[3], '/ip address add address=192.168.10.2/24 interface=bridge1')
      assert.equal(lines[4], '/ip route add gateway=192.168.10.1')
      assert.equal(lines[5], '/ip dns set servers=8.8.8.8 allow-remote-requests=yes')
      assert.equal(
        lines[6],
        ':execute ":foreach p in=[:toarray \\"wlan1,ether1\\"] do={ :do { /interface bridge port add bridge=bridge1 interface=\\$p horizon=none } on-error={} }"'
      )
      assert.equal(lines.length, 7)
    }
  })

  it('groups CRS328 ports by horizon inside a compact :execute line', async () => {
    const store = await createMikroTikStore('crs328')
    store.mtServicePort = 'ether1'
    store.useHorizon = true
    store.useFastFwd = true
    store.selectAll()
    store.generate()

    const lines = store.configTabs['Main config']
    assert.equal(lines[1], '/interface bridge add name=bridge1 fast-forward=yes')
    assert.equal(lines[2], '/ip address add address=192.168.10.2/24 interface=bridge1')
    assert.equal(lines[3], '/ip route add gateway=192.168.10.1')
    assert.equal(lines[4], '/ip dns set servers=8.8.8.8 allow-remote-requests=yes')

    const execLine = lines[5]
    assert.equal(lines.length, 6)
    const noneList = 'ether1,sfp-sfpplus1,sfp-sfpplus2,sfp-sfpplus3,sfp-sfpplus4'
    const horizonList = Array.from({ length: 23 }, (_, i) => `ether${i + 2}`).join(',')
    assert.equal(
      execLine,
      `:execute ":foreach p in=[:toarray \\"${noneList}\\"] do={ :do { /interface bridge port add bridge=bridge1 interface=\\$p horizon=none } on-error={} }; :foreach p in=[:toarray \\"${horizonList}\\"] do={ :do { /interface bridge port add bridge=bridge1 interface=\\$p horizon=1 } on-error={} }"`
    )
    assert.ok(execLine.length < 1024, `expected < 1024 bytes, got ${execLine.length}`)
  })

  it('uses a direct :do block without :foreach for a single-port selection', async () => {
    const store = await createMikroTikStore('crs328')
    store.mtServicePort = ''
    store.useHorizon = true
    store.selectedPorts = ['ether1']
    store.generate()

    const lines = store.configTabs['Main config']
    assert.equal(
      lines[lines.length - 1],
      ':execute ":do { /interface bridge port add bridge=bridge1 interface=ether1 horizon=1 } on-error={}"'
    )
  })

  it('applies expected defaults for ports, uplinksAsAccess, portsProtected, and useHorizon', async () => {
    const pinia = createPinia()
    setActivePinia(pinia)
    const store = useConfigStore(pinia)
    assert.equal(store.portsProtected, false)
    assert.equal(store.useHorizon, false)
    assert.equal(store.uplinksAsAccess, true)
    assert.deepEqual(store.selectedPorts, store.currentModel.ports)

    store.ip = '192.168.10.2'
    store.mask = '255.255.255.0'
    store.gateway = '192.168.10.1'
    store.generate()
    const ciscoLines = store.configTabs['Main config']
    assert.ok(ciscoLines.every((l) => l.trim() !== 'switchport protected'))
    assert.ok(ciscoLines.includes('  no switchport protected'))
    assert.ok(ciscoLines.every((l) => l.trim() !== 'switchport mode trunk'))

    store.brand = 'mikrotik'
    await Promise.resolve()
    store.modelId = 'crs328'
    await Promise.resolve()
    assert.deepEqual(store.selectedPorts, store.currentModel.ports)
    assert.equal(store.uplinksAsAccess, true)
    store.generate()
    const execLine = store.configTabs['Main config'].at(-1)
    assert.ok(execLine.includes('horizon=none'))
    assert.ok(!execLine.includes('horizon=1'))
  })
})
