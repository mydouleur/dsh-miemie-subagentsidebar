import { useEffect, useState } from 'react'
import { en, zh, type CopyKey } from './locale-dicts.ts'

export type { CopyKey } from './locale-dicts.ts'

interface LocaleFace {
  getSnapshot: () => { active: string, revision?: number }
  subscribe?: (listener: () => void) => () => void
  bind?: (ns: string) => (key: string, params?: Record<string, string | number>) => string
}

let localeService: LocaleFace | undefined

export function attachLocale(service: LocaleFace | undefined): void {
  localeService = service
}

function activeLocale(): string {
  return localeService?.getSnapshot().active
    ?? (typeof navigator !== 'undefined' ? navigator.language : '')
    ?? 'en'
}

export function isZh(): boolean {
  return activeLocale().toLowerCase().startsWith('zh')
}

/** Re-render hook for non-slot-owned module helpers that read module-level t(). */
export function useLocaleRevision(): number {
  const [rev, setRev] = useState(0)
  useEffect(() => {
    const service = localeService
    if (service?.subscribe === undefined) return undefined
    return service.subscribe(() => { setRev(r => r + 1) })
  }, [])
  void rev
  return localeService?.getSnapshot().revision ?? 0
}

export function t(key: CopyKey, params?: Record<string, string | number>): string {
  const dict = activeLocale().toLowerCase().startsWith('zh') ? zh : en
  let text: string = dict[key] ?? en[key] ?? zh[key] ?? key
  if (params !== undefined) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
  }
  return text
}

export function chatT(key: string, params?: Record<string, string | number>): string | undefined {
  const service = localeService
  if (service === undefined)
    return undefined
  try {
    const translate = service.bind?.('chat')
    if (typeof translate !== 'function')
      return undefined
    const text = translate(key, params)
    return typeof text === 'string' && text !== '' && text !== key
      ? text
      : undefined
  } catch {
    return undefined
  }
}

export function localeSignature(): string {
  const snap = localeService?.getSnapshot()
  return `${activeLocale()}:${snap?.revision ?? 0}`
}
