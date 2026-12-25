/**
 * dsh-miemie-subagentsidebar — standalone subagent tree & topology sidebar plugin.
 *
 * Mounts ONLY one official right-sidebar tab type and its `sidebar.right.pane.tab`
 * slot body. `keepMounted` is intentionally left at its official default (`false`)
 * so leaving the tab unmounts the page, stops polling, and leaves no hidden React
 * subtree running in the background.
 */
import type { ReactNode } from 'react'
import { attachLocale } from './locale.ts'
import { en, zh } from './locale-dicts.ts'
import { allStyles } from './styles.ts'
import { TreePage } from './tree-page.tsx'

export const name = 'dsh-miemie-subagentsidebar'
export const NS = 'miemie-subagentsidebar'
export const TAB_IMPL_ID = 'dsh-miemie-subagentsidebar'
export const TAB_KIND = 'miemie-subagent-tree'

export const inject = ['slots', 'locale', 'sessions', 'sidebarRight', 'sidebarRightTabs']

interface ClientContext {
  effect(callback: () => unknown | (() => void), label?: string): void
  inject(services: string[], callback: (ctx: ClientContext) => void): void
  locale: {
    register(ns: string, dicts: Record<string, Record<string, string>>): () => void
    getSnapshot(): { active: string, revision: number }
    subscribe(listener: () => void): () => void
    bind(ns: string): (key: string, params?: Record<string, string | number>) => string
  }
  slots: {
    inject(key: string, callback: () => unknown): () => void
    register(options: Record<string, unknown>, component: (props: never) => unknown): () => void
  }
  sidebarRightTabs?: {
    register(definition: Record<string, unknown>): () => void
  }
}

function TreeIcon(props?: { size?: number, className?: string }): ReactNode {
  const size = props?.size ?? 16
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={props?.className} aria-hidden="true">
      <rect x="3" y="4" width="6" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="15" y="10" width="6" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="15" y="18" width="6" height="4" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 6.5h2.5a2 2 0 0 1 2 2v3.5a2 2 0 0 0 2 2H15M13.5 12h1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function apply(ctx: ClientContext): void {
  ctx.effect(() => {
    const dispose = ctx.locale.register(NS, { zh, en })
    attachLocale({
      getSnapshot: () => ctx.locale.getSnapshot(),
      subscribe: listener => ctx.locale.subscribe(listener),
      bind: ns => ctx.locale.bind(ns),
    })
    return () => {
      attachLocale(undefined)
      if (typeof dispose === 'function') dispose()
    }
  }, `${name}: locale`)

  ctx.effect(() => {
    if (typeof document === 'undefined' || document.head === null) return undefined
    const tag = document.createElement('style')
    tag.setAttribute('data-miemie-subagentsidebar', 'styles')
    tag.textContent = allStyles
    document.head.appendChild(tag)
    return () => { tag.remove() }
  }, `${name}: styles`)

  ctx.inject(['sidebarRightTabs'], (scope) => {
    scope.effect(() => {
      const tabs = scope.sidebarRightTabs
      if (tabs === undefined) return undefined
      const t = ctx.locale.bind(NS)
      return tabs.register({
        id: TAB_IMPL_ID,
        kind: TAB_KIND,
        // keepMounted intentionally omitted (defaults to false upstream).
        priority: 'extension',
        title: () => t('panel.title'),
        guide: [{
          id: 'subagent-tree',
          order: 14,
          title: () => t('panel.title'),
          description: () => t('panel.description'),
          icon: TreeIcon,
        }],
      })
    }, `${name}: right-sidebar tab type`)
  })

  ctx.effect(
    () => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register(
      { name: 'sidebar.right.pane.tab', key: TAB_IMPL_ID, locale: NS },
      ((props: { sessionId?: string, visible?: boolean }) => (
        <TreePage {...props} __ctx={ctx as unknown as Parameters<typeof TreePage>[0]['__ctx']} />
      )) as never,
    )),
    `${name}: right-sidebar tab body`,
  )
}
