import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { build } from 'esbuild'

const require = createRequire(import.meta.url)
const root = new URL('../', import.meta.url)
const rootPath = decodeURIComponent(root.pathname).replace(/^\/([A-Za-z]:)/, '$1')

// ---------- 1. Host bundle smoke test ----------
const host = await import(`${root.href}index.js`)
assert.equal(host.name, 'dsh-miemie-subagentsidebar')
assert.equal(typeof host.apply, 'function')

const effects = []
let registeredRoute = null
let disposed = false
const fakeWebServer = {
  register(route) {
    registeredRoute = route
    return () => { disposed = true }
  },
}

function fakeResponse() {
  return {
    status: 0,
    headers: {},
    body: '',
    writeHead(status, headers) { this.status = status; Object.assign(this.headers, headers) },
    end(chunk) { if (chunk !== undefined) this.body += chunk },
  }
}

const now = Date.now()
const childEvents = [
  { type: 'turn/start', seq: 1, time: now, data: {} },
  {
    type: 'assistant/message',
    seq: 2,
    time: now + 1,
    data: { message: { content: [{ type: 'tool_use', id: 'call-1', name: 'read', input: { path: 'src/a.ts' } }, { type: 'tool-call', callId: 'call-1', name: 'read', arguments: '{"path":"src/a.ts"}' }] } },
  },
]
const doneEvents = [
  { type: 'turn/start', seq: 1, time: now - 5000, data: {} },
  { type: 'tool/call', seq: 2, time: now - 4000, data: { callId: 'c9', name: 'bash', arguments: '{"command":"ls"}' } },
  { type: 'tool/result', seq: 3, time: now - 3000, data: { callId: 'c9', name: 'bash' } },
  { type: 'assistant/message', seq: 4, time: now - 2000, data: { message: { content: [{ type: 'text', text: '子代理已经完成任务并给出最终结论。' }] } } },
]

const fakeCtx = {
  get(name) {
    if (name === 'subagents') {
      return {
        async listDescendants() {
          return [
            { kind: 'child', id: 'child-running', activity: 'running', label: '查代码', mode: 'continuable' },
            { kind: 'child', id: 'child-done', activity: 'inactive', label: '跑测试', mode: 'one-shot' },
          ]
        },
      }
    }
    if (name === 'sessions') {
      return {
        get(id) {
          if (id === 'child-running') return { snapshotEvents: () => childEvents }
          if (id === 'child-done') return { snapshotEvents: () => doneEvents }
          return { snapshotEvents: () => [] }
        },
      }
    }
    return undefined
  },
  inject(services, cb) {
    if (services.includes('webServer')) cb({ webServer: fakeWebServer })
  },
  effect(cb, label) {
    const cleanup = cb()
    effects.push({ cleanup, label })
  },
}

host.apply(fakeCtx)
assert.ok(registeredRoute, 'Host must register the live route')
assert.equal(registeredRoute.kind, 'exact')
assert.equal(registeredRoute.path, '/miemie-subagentsidebar/live')

{
  const res = fakeResponse()
  await registeredRoute.handler({ method: 'POST', url: registeredRoute.path, headers: {} }, res)
  assert.equal(res.status, 405)
}
{
  const res = fakeResponse()
  await registeredRoute.handler({ method: 'GET', url: `${registeredRoute.path}?rootSessionId=..%2Fbad`, headers: {} }, res)
  assert.equal(res.status, 400)
}
{
  const res = fakeResponse()
  await registeredRoute.handler({ method: 'GET', url: `${registeredRoute.path}?rootSessionId=root-1`, headers: {} }, res)
  assert.equal(res.status, 200, `live route returned ${res.status}: ${res.body}`)
  const data = JSON.parse(res.body)
  assert.ok(data.live['child-running'], 'running child must appear in live map')
  assert.equal(data.live['child-running'].running, true)
  assert.equal(data.live['child-done'].running, false)
  assert.equal(data.live['child-done'].text, '子代理已经完成任务并给出最终结论。')
  // Cached second call produces identical payload
  const res2 = fakeResponse()
  await registeredRoute.handler({ method: 'GET', url: `${registeredRoute.path}?rootSessionId=root-1`, headers: {} }, res2)
  assert.equal(res2.body, res.body, 'cached fold must be byte-identical')
}
for (const item of effects.reverse()) {
  if (typeof item.cleanup === 'function') await item.cleanup()
}
assert.equal(disposed, true, 'Host effect cleanup must dispose the route')
console.log('[smoke] Host route OK (200/400/405, fold summary, text, cache, dispose)')

// ---------- 2. Pure model buildTasksModel offline test via esbuild ----------
const modelBundle = await build({
  stdin: {
    contents: `export { buildTasksModel } from './src/client/views/tasks-model.ts';`,
    resolveDir: rootPath,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
})
const modelMod = await import(`data:text/javascript;base64,${Buffer.from(modelBundle.outputFiles[0].text).toString('base64')}`)
const model = modelMod.buildTasksModel({
  byId: {
    root1: { id: 'root1', displayTitle: '主会话' },
    c1: { id: 'c1', displayTitle: '子1', origin: 'subagent', parentId: 'root1', running: true },
    c2: { id: 'c2', displayTitle: '子2', origin: 'subagent', parentId: 'root1', running: false },
  },
  catalogs: {
    root1: { state: 'ready', entries: [
      { id: 'c1', createdAt: 1, mode: 'continuable', label: '查代码' },
      { id: 'c2', createdAt: 2, mode: 'one-shot', label: '写测试' },
    ], error: null },
    c1: { state: 'ready', entries: [], error: null },
    c2: { state: 'ready', entries: [], error: null },
  },
  rootId: 'root1',
  currentSessionId: 'root1',
  live: {},
  runs: [],
  teamMembers: [],
  folded: false,
})
const agentIds = model.filter(n => n.kind === 'agent').map(n => n.id)
assert.deepEqual(agentIds, ['root1', 'c1', 'c2'], 'model must include root and direct children in order')
console.log('[smoke] buildTasksModel OK (nodes:', agentIds.join(', '), ')')

// ---------- 3. Client bundle module loader contract test ----------
const clientCode = await readFile(new URL('../client.js', import.meta.url), 'utf8')
let loadedDef = null
vm.runInNewContext(clientCode, {
  window: {
    __ModuleLoader__: {
      load(def) { loadedDef = def },
    },
  },
}, { timeout: 5000 })
assert.ok(loadedDef, 'client.js must call window.__ModuleLoader__.load')
assert.equal(loadedDef.id, 'dsh-miemie-subagentsidebar')
assert.equal(typeof loadedDef.factory, 'function')

const realReact = require('react')
const realJsx = require('react/jsx-runtime')
const fakePrimitives = new Proxy({}, {
  get(_target, prop) {
    if (prop === 'StateDot') return () => null
    if (prop === 'Button') return () => null
    return () => null
  },
})
const mod = loadedDef.factory((spec) => {
  if (spec === 'react') return realReact
  if (spec === 'react/jsx-runtime') return realJsx
  if (spec === '@deepseek-ai/dsh-client-ui-primitives/client') return fakePrimitives
  throw new Error('Unexpected external require: ' + spec)
})
assert.equal(typeof mod.apply, 'function')

const cleanups = []
const slotRegs = []
let tabTypeDef = null
const registeredDicts = {}
const fakeClientCtx = {
  locale: {
    register(ns, dicts) { Object.assign(registeredDicts, dicts); return () => {} },
    getSnapshot() { return { active: 'zh', revision: 1 } },
    subscribe() { return () => {} },
    bind(ns) {
      return (key) => {
        // Mirror host behavior: missing key returns the raw key string.
        const template = registeredDicts[key] ?? registeredDicts.zh?.[key] ?? key
        return template
      }
    },
  },
  slots: {
    inject(name, cb) {
      assert.equal(name, 'sidebar.right.pane.tab')
      cb()
      return () => {}
    },
    register(options) {
      slotRegs.push(options)
      return () => {}
    },
  },
  sidebarRightTabs: {
    register(def) {
      tabTypeDef = def
      return () => {}
    },
  },
  inject(services, cb) {
    if (services.includes('sidebarRightTabs')) cb(fakeClientCtx)
  },
  effect(cb) {
    const c = cb()
    if (typeof c === 'function') cleanups.push(c)
  },
}
mod.apply(fakeClientCtx)
assert.ok(tabTypeDef, 'client apply must register a right-sidebar tab type')
assert.equal(tabTypeDef.kind, 'miemie-subagent-tree')
assert.equal(tabTypeDef.id, 'dsh-miemie-subagentsidebar')
assert.ok(!tabTypeDef.keepMounted, 'keepMounted must not be true (defaults to false)')
const zhTitle = tabTypeDef.title('')
assert.equal(zhTitle, '子代理树', `tab/guide title must render 子代理树, got: ${zhTitle}`)
const zhDesc = tabTypeDef.guide[0].description()
assert.ok(zhDesc && !zhDesc.startsWith('panel.'), `guide description must not be a raw key, got: ${zhDesc}`)
const zhGuideTitle = tabTypeDef.guide[0].title()
assert.equal(zhGuideTitle, '子代理树')
assert.equal(slotRegs.length, 1)
assert.equal(slotRegs[0].name, 'sidebar.right.pane.tab')
assert.equal(slotRegs[0].key, 'dsh-miemie-subagentsidebar')
for (const c of cleanups.reverse()) c()
console.log('[smoke] Client module loader wrapper & right-sidebar slot contract OK')
