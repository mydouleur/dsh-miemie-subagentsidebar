/**
 * Adapted from dsh-better-sidebar (MIT License, Copyright (c) 2026 dsh-external).
 * Part of dsh-miemie-subagentsidebar; trimmed to a standalone official right-sidebar view.
 * See THIRD-PARTY-NOTICES.md and LICENSE in this package.
 */
export type ProcessActivity
  = | 'read' | 'readImage' | 'search' | 'write' | 'edit' | 'commands' | 'code'
    | 'webSearch' | 'webFetch' | 'subagents' | 'plan' | 'questions' | 'tools'

export interface ProcessActivitySummary {
  counts: { kind: ProcessActivity, count: number }[]
  running?: ProcessActivity
  runningDetail: string
  preparing?: true
}

export interface SidebarSessionSummary {
  id: string
  cwd?: string
  displayTitle: string
  /** Coarse durable origin for navigation filtering (subagent children, side conversations). */
  origin?: 'subagent' | 'side'
  /** Durable direct parent session id (present on subagent children and side conversations). */
  parentId?: string
  /** Whether the session's agent is currently running. */
  running?: boolean
}

export interface SidebarSubagentAddress {
  parentSessionId: string
  childSessionId: string
  /** `unknown` keeps a child visible without claiming continuation support. */
  mode: 'one-shot' | 'continuable' | 'unknown'
}

export interface SidebarSessionEvent {
  type: string
  seq: number
  time: number
  data: Record<string, unknown>
}

export interface SidebarChildLiveView {
  /**
   * The catalog's activity flag. Present on every CHILD row; ABSENT on the
   * topology root, which the host cannot classify (the caller already knows
   * its session's running state from the session list).
   */
  running?: boolean
  /** The child's newest assistant text (the card's detail line). */
  text?: string
  /** The newest range's merged activity; absent when that range called nothing. */
  summary?: ProcessActivitySummary
  /** Epoch ms of the newest event observed. */
  lastEventTime?: number
}

export interface SidebarTokenUsage {
  uncachedInputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
}

export interface SidebarSubagentTiming {
  settledMs: number
  /** The open turn: `since` = its `turn/start` time, `through` = the newest folded event. */
  active?: { since: number, through: number }
}

export interface SidebarSubagentCatalogEntry {
  /** Child session id (`childId` in the durable event). */
  id: string
  /** Epoch ms the child was created. */
  createdAt: number
  /** `unknown` keeps a child visible without claiming continuation support. */
  mode: 'one-shot' | 'continuable' | 'unknown'
  /** Mode-specific label; continuable children always carry one. */
  label?: string
  /**
   * The child's agent name, unique among its siblings (catalog payload v3).
   * Absent on entries recorded before names existed, and on modes that never
   * carried one.
   */
  name?: string
}

export interface SidebarModelRoute {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface SidebarProjectionSnapshot {
  values: {
    subagentCatalog?: readonly SidebarSubagentCatalogEntry[]
    /** Routes recorded by the host for this session's last request and next request. */
    modelSelection?: { lastUsed: SidebarModelRoute | null, next: SidebarModelRoute | null }
    /** The Lead Session's team board (only the team's Lead carries one). */
    agentTeam?: SidebarTeamProjection
    /** Provider-reported token usage, accumulated over the session's log. */
    tokenUsage?: SidebarTokenUsage
    /** Turn timing of a descriptor-backed CHILD session (see ./session-metrics.ts). */
    subagentTiming?: SidebarSubagentTiming
  }
  state: 'idle' | 'loading' | 'ready' | 'error'
  error: { code?: string, message?: string } | null
}

export interface SidebarTeamTaskView {
  id: string
  revision: number
  subject: string
  description: string
  status: 'pending' | 'in_progress' | 'completed' | 'deleted'
  ownerName?: string
  blockedBy: string[]
  writeScopes: string[]
  ready: boolean
  writeScopeWarnings: string[]
}

export interface SidebarTeamProjection {
  /** The durable Team-mode selection; `false` means this session runs no team. */
  enabled?: boolean
  tasks: readonly SidebarTeamTaskView[]
  failure?: string
}

export interface SidebarSessionList {
  byId: Record<string, SidebarSessionSummary>
  projectionsBySession?: Readonly<Record<string, SidebarProjectionSnapshot>>
}
