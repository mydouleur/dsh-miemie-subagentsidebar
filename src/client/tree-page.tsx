/**
 * Standalone Subagent tree / topology page for the official right Sidebar.
 * Adapted from dsh-better-sidebar's Tasks view (MIT, Copyright (c) 2026 dsh-external);
 * stripped of the body-mounted workbench, global observers, keepMounted retention,
 * private window hosts and jobs/task-editor windows.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useSyncExternalStore } from 'react'
import { IconRefreshOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { t, isZh, useLocaleRevision } from './locale.ts'
import { ActionButton, IconButton, Notice } from './views/controls.tsx'
import { sessionMetrics, totalTokens, formatTokens, elapsedMs } from './views/session-metrics.ts'
import { subagentCatalogs } from './views/subagent-catalog.ts'
import { countSubagentDescendants, isSideThreadSummary, rootAncestor } from './views/subagent-lineage.ts'
import legacy from './views/subagent-view.module.css'
import { TasksGraph } from './views/tasks-graph.tsx'
import { buildTasksModel } from './views/tasks-model.ts'
import { activityLine, stateLabel } from './views/tasks-shared.tsx'
import { TasksTree } from './views/tasks-tree.tsx'
import type {
  SidebarChildLiveView,
  SidebarSubagentAddress,
} from './views/model-types.ts'
import type { WorkflowRunView } from './views/workflow-types.ts'
import type { TasksAgentNode, TasksFoldNode } from './views/tasks-model.ts'
import pageCss from './views/page.module.css'

const POLL_MS = 3000
const LIVE_ENDPOINT = '/miemie-subagentsidebar/live'
const VIEW_MODE_KEY = 'miemie-subagentsidebar:viewMode'
const NO_LIVE: Readonly<Record<string, SidebarChildLiveView>> = {}
const NO_RUNS: readonly WorkflowRunView[] = []

interface TreeContext {
  sessions: {
    list: {
      getSnapshot: () => {
        byId: Record<string, import('./views/model-types.ts').SidebarSessionSummary>
        projectionsBySession?: Record<string, import('./views/model-types.ts').SidebarProjectionSnapshot>
      }
      subscribe: (listener: () => void) => () => void
    }
    refreshProjections?: (sessionId: string) => Promise<void> | void
  }
  sidebarRight?: {
    mounted?: { getSnapshot: () => string | undefined }
    openResource?: (address: string, options?: { kind?: string, preferNewPane?: boolean }) => void
  }
  get(name: string): unknown
}

function sameSummary(left: SidebarChildLiveView['summary'], right: SidebarChildLiveView['summary']): boolean {
  if (left === right) return true
  if (left === undefined || right === undefined) return false
  if (left.running !== right.running || left.preparing !== right.preparing
    || left.runningDetail !== right.runningDetail || left.counts.length !== right.counts.length) {
    return false
  }
  return left.counts.every((entry, index) => {
    const other = right.counts[index]!
    return entry.kind === other.kind && entry.count === other.count
  })
}

function sameLiveView(left: SidebarChildLiveView | undefined, right: SidebarChildLiveView | undefined): boolean {
  if (left === right) return true
  if (left === undefined || right === undefined) return false
  return left.running === right.running && left.text === right.text
    && left.lastEventTime === right.lastEventTime && sameSummary(left.summary, right.summary)
}

function sameLive(left: Readonly<Record<string, SidebarChildLiveView>>, right: Readonly<Record<string, SidebarChildLiveView>>): boolean {
  if (left === right) return true
  const keys = Object.keys(left)
  if (keys.length !== Object.keys(right).length) return false
  return keys.every(key => Object.hasOwn(right, key) && sameLiveView(left[key], right[key]))
}

function subagentChatAddress(address: SidebarSubagentAddress): string {
  const query = new URLSearchParams({ parent: address.parentSessionId, mode: address.mode })
  return `dsh-resource://subagentchat/session/${encodeURIComponent(address.childSessionId)}?${query.toString()}`
}

function readStoredMode(): 'graph' | 'tree' {
  try {
    const raw = window.localStorage.getItem(VIEW_MODE_KEY)
    return raw === 'tree' ? 'tree' : 'graph'
  } catch {
    return 'graph'
  }
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`
}

export function TreePage(props: { sessionId?: string, visible?: boolean } & { __ctx: TreeContext }): ReactNode {
  const ctx = props.__ctx
  useLocaleRevision()
  const pageRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const element = pageRef.current
    if (element === null || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1]
      if (entry !== undefined) setInView(entry.isIntersecting)
    })
    observer.observe(element)
    return () => { observer.disconnect() }
  }, [])

  const active = inView && props.visible !== false
  const sessions = ctx.sessions
  const list = useSyncExternalStore(
    useMemo(() => (callback: () => void) => sessions.list.subscribe(callback), [sessions]),
    useCallback(() => sessions.list.getSnapshot(), [sessions]),
  )
  const byId = list.byId
  const sessionId = props.sessionId ?? ctx.sidebarRight?.mounted?.getSnapshot() ?? ''
  const catalogs = useMemo(() => subagentCatalogs(list.projectionsBySession), [list.projectionsBySession])
  const metrics = useMemo(() => sessionMetrics(list.projectionsBySession), [list.projectionsBySession])
  const rootId = useMemo(() => (sessionId === '' ? undefined : rootAncestor(byId, sessionId)), [byId, sessionId])
  const rootSummary = rootId === undefined ? undefined : byId[rootId]

  const [refreshTick, setRefreshTick] = useState(0)
  const [live, setLive] = useState<Readonly<Record<string, SidebarChildLiveView>>>(NO_LIVE)
  const publishedLive = useRef<Readonly<Record<string, SidebarChildLiveView>>>(NO_LIVE)

  useEffect(() => {
    publishedLive.current = NO_LIVE
    setLive(NO_LIVE)
  }, [rootId])

  useEffect(() => {
    if (rootId === undefined || !active) return undefined
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    let controller: AbortController | undefined

    const poll = async (): Promise<void> => {
      if (cancelled) return
      controller = new AbortController()
      try {
        const response = await fetch(`${LIVE_ENDPOINT}?rootSessionId=${encodeURIComponent(rootId)}`, {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
        })
        if (response.ok) {
          const result = (await response.json()) as { live?: Record<string, SidebarChildLiveView> }
          const next = result.live ?? {}
          if (!cancelled && !sameLive(publishedLive.current, next)) {
            publishedLive.current = next
            setLive(next)
          }
        }
      } catch {
        // Keep the last good live map; network or abort failures never flash the cards empty.
      }
      if (!cancelled) timer = setTimeout(() => { void poll() }, POLL_MS)
    }
    void poll()

    return () => {
      cancelled = true
      if (timer !== undefined) clearTimeout(timer)
      controller?.abort()
    }
  }, [rootId, active, refreshTick])

  const [modeOverride, setModeOverrideState] = useState<'graph' | 'tree' | undefined>(undefined)
  const mode = modeOverride ?? readStoredMode()
  const setModeOverride = useCallback((next: 'graph' | 'tree'): void => {
    setModeOverrideState(next)
    try { window.localStorage.setItem(VIEW_MODE_KEY, next) } catch { /* ignore storage quota */ }
  }, [])

  const [foldOverride, setFoldOverride] = useState<boolean | undefined>(undefined)
  const folded = foldOverride ?? true
  const [foldedIds, setFoldedIds] = useState<ReadonlySet<string>>(() => new Set())
  const [expandedGroups, setExpandedGroups] = useState<ReadonlySet<string>>(() => new Set())
  const [collapsedIds, setCollapsedIds] = useState<ReadonlySet<string>>(() => new Set())

  // Reset per-tree fold state when the topology root changes.
  useEffect(() => {
    setFoldedIds(new Set())
    setExpandedGroups(new Set())
    setCollapsedIds(new Set())
  }, [rootId])

  const model = useMemo(
    () => (rootId === undefined || sessionId === ''
      ? []
      : buildTasksModel({
          byId,
          catalogs,
          rootId,
          currentSessionId: sessionId,
          live,
          metrics,
          projections: list.projectionsBySession,
          runs: NO_RUNS,
          teamMembers: [],
          teamTasks: [],
          folded,
          autoFoldSettled: true,
          autoFoldBranches: true,
          autoFoldIdle: true,
          foldedIds,
          expandedGroups,
        })),
    [byId, catalogs, rootId, sessionId, live, metrics, list.projectionsBySession, folded, foldedIds, expandedGroups],
  )

  const [popover, setPopover] = useState<{ nodeId: string, top: number, left: number } | null>(null)
  const closePopover = useCallback((): void => { setPopover(null) }, [])

  useEffect(() => {
    if (popover !== null && !model.some(node => node.id === popover.nodeId)) setPopover(null)
  }, [popover, model])

  const openConversation = useCallback((target: SidebarSubagentAddress | string): void => {
    const workspace = ctx.get('uiWorkspace') as { openSession?: (t: SidebarSubagentAddress | string) => void } | undefined
    if (typeof workspace?.openSession === 'function') {
      workspace.openSession(target)
      return
    }
    try {
      const sessionsFace = sessions as unknown as { open?: (id: string) => void }
      if (typeof target === 'string') sessionsFace.open?.(target)
    } catch { /* best-effort fallback */ }
  }, [ctx, sessions])

  const openChild = useCallback((address: SidebarSubagentAddress, place: 'right' | 'side' | 'main' = 'right'): void => {
    setPopover(null)
    if (place !== 'main') {
      try {
        const right = ctx.sidebarRight ?? ctx.get('sidebarRight') as TreeContext['sidebarRight']
        if (typeof right?.openResource === 'function') {
          right.openResource(subagentChatAddress(address), {
            kind: 'subagentchat',
            ...(place === 'side' ? { preferNewPane: true } : {}),
          })
          return
        }
      } catch { /* fall through to main view */ }
    }
    try { openConversation(address) } catch { /* ignore */ }
  }, [ctx, openConversation])

  const jumpToNode = useCallback((node: TasksAgentNode, place: 'right' | 'side' | 'main'): void => {
    if (node.childAddress !== undefined) {
      openChild(node.childAddress, place)
    } else if (rootId !== undefined) {
      setPopover(null)
      try { openConversation(rootId) } catch { /* ignore */ }
    }
  }, [openChild, openConversation, rootId])

  const refresh = useCallback((parentSessionId: string): void => {
    void sessions.refreshProjections?.(parentSessionId)
    setRefreshTick(tick => tick + 1)
  }, [sessions])

  const onNodeInfo = useCallback((node: TasksAgentNode, anchor: HTMLElement): void => {
    const box = pageRef.current?.getBoundingClientRect()
    const rect = anchor.getBoundingClientRect()
    const baseLeft = box === undefined ? 12 : rect.left - box.left
    const baseTop = box === undefined ? 44 : rect.bottom - box.top + 6
    const width = box?.width ?? 300
    const height = box?.height ?? 600
    setPopover(current => {
      if (current?.nodeId === node.id) return null
      return {
        nodeId: node.id,
        left: Math.max(8, Math.min(baseLeft - 40, width - 272)),
        top: Math.max(40, Math.min(baseTop, height - 210)),
      }
    })
  }, [])

  const onWorkflowInfo = useCallback(() => { /* workflow nodes disabled in this focused build */ }, [])
  const onOpenTask = useCallback(() => { /* task editor window intentionally not included */ }, [])

  const toggleCollapse = useCallback((nodeId: string): void => {
    setCollapsedIds((current) => {
      const next = new Set(current)
      if (!next.delete(nodeId)) next.add(nodeId)
      return next
    })
  }, [])
  const collapseAllTree = useCallback((): void => {
    const parents = new Set<string>()
    for (const node of model) if (node.parentId !== undefined) parents.add(node.parentId)
    setCollapsedIds(parents)
  }, [model])
  const expandAllTree = useCallback((): void => { setCollapsedIds(new Set()) }, [])
  const foldNode = useCallback((node: TasksAgentNode): void => {
    setFoldedIds((current) => { const next = new Set(current); next.add(node.id); return next })
  }, [])
  const expandGroup = useCallback((node: TasksFoldNode): void => {
    setExpandedGroups((current) => { const next = new Set(current); next.add(node.id); return next })
    setFoldedIds((current) => {
      if (!node.memberIds.some(id => current.has(id))) return current
      const next = new Set(current)
      for (const id of node.memberIds) next.delete(id)
      return next
    })
  }, [])
  const toggleFold = useCallback((): void => {
    if (!folded) setExpandedGroups(current => (current.size === 0 ? current : new Set()))
    setFoldOverride(!folded)
  }, [folded])

  const totals = useMemo(
    () => (rootId === undefined ? { count: 0, runningCount: 0 } : countSubagentDescendants(byId, rootId)),
    [byId, rootId],
  )
  const failedParents = useMemo(
    () => Object.entries(catalogs).filter(([, catalog]) => catalog?.state === 'error').map(([parent]) => parent),
    [catalogs],
  )
  const summaryBackedLoading = rootId !== undefined
    && (catalogs[rootId] === undefined
      || (catalogs[rootId]?.state === 'ready' && catalogs[rootId]?.entries.length === 0))
    && Object.values(byId).some(
      summary => summary.origin === 'subagent' && summary.parentId === rootId && !isSideThreadSummary(summary),
    )
  const readyEmpty = rootId !== undefined
    && catalogs[rootId]?.state === 'ready'
    && catalogs[rootId]?.entries.length === 0
    && !Object.values(byId).some(
      summary => summary.origin === 'subagent' && summary.parentId === rootId && !isSideThreadSummary(summary),
    )

  const countLabel = totals.count === 0
    ? undefined
    : totals.runningCount > 0
      ? t('subagentCountRunning', { count: totals.count, running: totals.runningCount })
      : t('subagentCount', { count: totals.count })

  const openNode = popover === null ? undefined : model.find(candidate => candidate.id === popover.nodeId)
  const zh = isZh()

  return (
    <div className={pageCss.page} ref={pageRef} data-miemie-subagent-tree="">
      <div className={legacy.subagent}>
        <div className={legacy.subagentHeader}>
          <span className={legacy.subagentHeading}>
            <span className={legacy.subagentTitle}>{t('subagent')}</span>
            {rootSummary?.displayTitle !== undefined && rootSummary.displayTitle !== '' && (
              <>
                <span className={legacy.subagentSep} aria-hidden="true">·</span>
                <span className={legacy.subagentSubject} title={rootSummary.displayTitle}>{rootSummary.displayTitle}</span>
              </>
            )}
          </span>
          {countLabel !== undefined && <span className={legacy.subagentCount}>{countLabel}</span>}
          <IconButton
            size="sm"
            className={legacy.subagentRefresh}
            icon={<IconRefreshOutlineRegular size={14} />}
            label={t('refresh')}
            title={t('refresh')}
            disabled={rootId === undefined}
            onClick={() => { if (rootId !== undefined) refresh(rootId) }}
          />
        </div>
        {failedParents.length > 0 && (
          <div className={legacy.subagentError} role="alert">
            <span>{t('catalogLoadFailed', { count: failedParents.length })}</span>
            <ActionButton
              variant="outline"
              size="sm"
              className={legacy.subagentErrorRetry}
              onClick={() => { for (const parent of failedParents) refresh(parent) }}
            >
              <IconRefreshOutlineRegular size={14} />
              {t('retry')}
            </ActionButton>
          </div>
        )}
        {readyEmpty && <Notice kind="empty" tone="page">{t('subagentEmpty')}</Notice>}
        {!readyEmpty && rootId !== undefined && (
          mode === 'graph'
            ? (
                <TasksGraph
                  nodes={model}
                  folded={folded}
                  rootId={rootId}
                  loading={summaryBackedLoading}
                  onNodeInfo={onNodeInfo}
                  onWorkflowInfo={onWorkflowInfo}
                  onOpenTask={onOpenTask}
                  onToggleFold={toggleFold}
                  onExpandGroup={expandGroup}
                  onFoldNode={foldNode}
                  mode={mode}
                  onModeChange={setModeOverride}
                />
              )
            : (
                <TasksTree
                  visible={active}
                  nodes={model}
                  folded={folded}
                  collapsedIds={collapsedIds}
                  onToggleCollapse={toggleCollapse}
                  onCollapseAll={collapseAllTree}
                  onExpandAll={expandAllTree}
                  loading={summaryBackedLoading}
                  onNodeInfo={onNodeInfo}
                  onWorkflowInfo={onWorkflowInfo}
                  onOpenTask={onOpenTask}
                  onToggleFold={toggleFold}
                  onExpandGroup={expandGroup}
                  mode={mode}
                  onModeChange={setModeOverride}
                />
              )
        )}
      </div>
      {popover !== null && openNode !== undefined && openNode.kind === 'agent' && (
        <>
          <div className={pageCss.popoverBackdrop} onClick={closePopover} />
          <div className={pageCss.popover} style={{ top: popover.top, left: popover.left }} role="dialog">
            <div className={pageCss.popTitle}>{openNode.label}</div>
            <div className={pageCss.popLine}>
              {stateLabel(openNode.state)}
              {openNode.mode === 'continuable' ? ` · ${t('subagentModeContinuable')}` : openNode.mode === 'one-shot' ? ` · ${t('subagentModeOneShot')}` : ''}
            </div>
            {activityLine(openNode) !== undefined && <div className={pageCss.popLine}>{activityLine(openNode)}</div>}
            {openNode.model !== undefined && (
              <div className={pageCss.popLine}>{openNode.model.provider}/{openNode.model.model}{openNode.model.reasoningEffort ? ` · ${openNode.model.reasoningEffort}` : ''}</div>
            )}
            {openNode.metrics?.usage !== undefined && (
              <div className={pageCss.popLine}>Token: {formatTokens(totalTokens(openNode.metrics.usage))}</div>
            )}
            {elapsedMs(openNode.metrics?.timing, Date.now()) !== undefined && (
              <div className={pageCss.popLine}>{formatDuration(elapsedMs(openNode.metrics?.timing, Date.now())!)}</div>
            )}
            <div className={pageCss.popActions}>
              {openNode.childAddress !== undefined ? (
                <>
                  <ActionButton variant="outline" size="sm" onClick={() => { jumpToNode(openNode, 'right') }}>
                    {zh ? '右侧栏打开' : 'Open in sidebar'}
                  </ActionButton>
                  <ActionButton variant="ghost" size="sm" onClick={() => { jumpToNode(openNode, 'side') }}>
                    {zh ? '分栏' : 'Split pane'}
                  </ActionButton>
                  <ActionButton variant="ghost" size="sm" onClick={() => { jumpToNode(openNode, 'main') }}>
                    {zh ? '主区域' : 'Main view'}
                  </ActionButton>
                </>
              ) : (
                <ActionButton variant="outline" size="sm" onClick={() => { jumpToNode(openNode, 'main') }}>
                  {zh ? '主区域打开' : 'Open in main view'}
                </ActionButton>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
