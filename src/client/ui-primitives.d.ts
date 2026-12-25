declare module '@deepseek-ai/dsh-client-ui-primitives/client' {
  import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react'
  export type StateDotState = 'idle' | 'ongoing' | 'done' | 'error' | 'warning' | 'info'
  export function StateDot(props: { state: StateDotState, size?: number, className?: string }): ReactNode
  export function Button(props: {
    variant?: 'ghost' | 'outline' | 'primary' | 'secondary' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    className?: string
    icon?: ReactNode
    children?: ReactNode
    'aria-label'?: string
    'aria-busy'?: boolean
    title?: string
    disabled?: boolean
    onClick?: (event: ReactMouseEvent<HTMLButtonElement>) => void
  }): ReactNode
  export function IconAgentPresetOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconBranchOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconChecklistOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconChevronDownOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconChevronRightOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconChevronUpOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconCodeOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconEditOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconEllipsisOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconFullscreenOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconGlobeOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconPlanOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconPlayOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconQuestionOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconRefreshOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconSearchOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconThinkOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconTreeCornerRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconUserOutlineRegular(props?: { size?: number, className?: string }): ReactNode
  export function IconUsersOutlineRegular(props?: { size?: number, className?: string }): ReactNode
}
