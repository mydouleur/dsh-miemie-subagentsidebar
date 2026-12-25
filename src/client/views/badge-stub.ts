/**
 * Adapted from dsh-better-sidebar (MIT License, Copyright (c) 2026 dsh-external).
 * Part of dsh-miemie-subagentsidebar; trimmed to a standalone official right-sidebar view.
 * See THIRD-PARTY-NOTICES.md and LICENSE in this package.
 */
import type { ReactNode } from 'react'
export type AgentCardBadgeComponent = (props: { sessionId: string }) => ReactNode
export function agentCardSessionId(_node: unknown): string | undefined {
  return undefined
}
