/**
 * Read-only live-preview route for the subagent tree: GET /miemie-subagentsidebar/live?rootSessionId=<id>.
 *
 * Authentication: `webServer.register` routes default to `auth: 'required'` and pass
 * through the Host's `webserver/authorize` admission before this handler runs.
 *
 * Data source: official `ctx.get('subagents').listDescendants` and read-only
 * `ctx.get('sessions').get(id).snapshotEvents()`. Never touches `job_output` cursors
 * or mutates sessions. Per-session fold cache keyed by `(length, lastSeq, running)`.
 */
import type { IncomingMessage, ServerResponse } from 'node:http'
import { foldProcess, type ProcessActivitySummary } from './process-activity.ts'

const ROUTE_PATH = '/miemie-subagentsidebar/live'
const SIDE_LABEL_PREFIX = 'Side: '
const ROOT_ID_PATTERN = /^[A-Za-z0-9._:-]{1,200}$/

export interface LiveChildView {
  running?: boolean
  text?: string
  summary?: ProcessActivitySummary
  lastEventTime?: number
}

interface SessionEventLike {
  type: string
  seq: number
  time: number
  data: Record<string, unknown>
}

interface HostContextFace {
  get(name: string): unknown
}

interface WebServerFace {
  register(route: {
    kind: 'exact'
    path: string
    handler: (request: IncomingMessage, response: ServerResponse) => void | Promise<void>
  }): () => void
}

export function mountLiveRoute(ctx: HostContextFace, webServer: WebServerFace): () => void {
  interface FoldEntry {
    length: number
    lastSeq: number
    running: boolean | undefined
    view: LiveChildView
  }
  const folds = new Map<string, FoldEntry>()

  return webServer.register({
    kind: 'exact',
    path: ROUTE_PATH,
    handler: async (request, response) => {
      if (request.method !== 'GET') {
        response.writeHead(405, { allow: 'GET' })
        response.end()
        return
      }
      try {
        const url = new URL(request.url ?? '/', 'http://127.0.0.1')
        const rootSessionId = url.searchParams.get('rootSessionId') ?? ''
        if (!ROOT_ID_PATTERN.test(rootSessionId)) {
          sendJson(response, 400, { error: 'invalid rootSessionId' })
          return
        }
        const subagents = ctx.get('subagents') as {
          listDescendants?: (rootId: string, signal?: AbortSignal) => Promise<Array<Record<string, unknown>>>
        } | undefined
        const sessions = ctx.get('sessions') as {
          get?: (id: string) => { snapshotEvents?: () => readonly SessionEventLike[] } | undefined
        } | undefined

        if (subagents?.listDescendants === undefined || sessions?.get === undefined) {
          sendJson(response, 503, { error: 'subagents or sessions service unavailable' })
          return
        }

        const signal = AbortSignal.timeout(15_000)
        let descendants: Array<Record<string, unknown>>
        try {
          descendants = await subagents.listDescendants(rootSessionId, signal)
        } catch (error) {
          sendJson(response, 502, { error: error instanceof Error ? error.message : String(error) })
          return
        }

        const tree = new Set<string>([rootSessionId])
        for (const entry of descendants) {
          if (typeof entry['id'] === 'string') tree.add(entry['id'])
        }
        for (const key of folds.keys()) {
          if (!tree.has(key)) folds.delete(key)
        }

        const live: Record<string, LiveChildView> = {}
        const foldInto = (sessionId: string, running: boolean | undefined): void => {
          const view: LiveChildView = running === undefined ? {} : { running }
          try {
            const session = sessions.get?.(sessionId)
            const events = (session?.snapshotEvents?.() ?? []) as readonly SessionEventLike[]
            const length = events.length
            const lastSeq = length === 0 ? -1 : events[length - 1]!.seq
            const cached = folds.get(sessionId)
            if (cached !== undefined && cached.length === length && cached.lastSeq === lastSeq && cached.running === running) {
              live[sessionId] = cached.view
              return
            }
            const fold = foldProcess(events as never, { live: running !== false })
            if (fold.current.counts.length > 0 || fold.current.running !== undefined) view.summary = fold.current
            if (fold.text !== undefined) view.text = fold.text
            if (fold.lastEventTime !== undefined) view.lastEventTime = fold.lastEventTime
            folds.set(sessionId, { length, lastSeq, running, view })
          } catch {
            // Keep the row even if one child's log is unreadable.
          }
          live[sessionId] = view
        }

        foldInto(rootSessionId, undefined)
        for (const entry of descendants) {
          if (entry['kind'] !== 'child') continue
          const label = typeof entry['label'] === 'string' ? entry['label'] : ''
          if (label.startsWith(SIDE_LABEL_PREFIX)) continue
          const id = entry['id']
          if (typeof id !== 'string') continue
          foldInto(id, entry['activity'] === 'running')
        }
        sendJson(response, 200, { live })
      } catch (error) {
        sendJson(response, 500, { error: error instanceof Error ? error.message : String(error) })
      }
    },
  })
}

function sendJson(response: ServerResponse, status: number, value: unknown): void {
  response.writeHead(status, { 'cache-control': 'no-store', 'content-type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(value))
}
