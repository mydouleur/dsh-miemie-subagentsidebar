import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react'
import clsx from 'clsx'
import css from './controls.module.css'

type Size = 'sm' | 'md' | undefined

export function IconButton(props: {
  size?: Size
  className?: string
  label: string
  title?: string
  icon: ReactNode
  onClick?: (event: ReactMouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
}): ReactNode {
  return (
    <button
      type="button"
      aria-label={props.label}
      title={props.title ?? props.label}
      className={clsx(css.iconButton, props.size === 'md' ? css.md : css.sm, props.className)}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.icon}
    </button>
  )
}

export function ActionButton(props: {
  variant?: 'ghost' | 'outline' | 'primary'
  size?: Size
  className?: string
  children?: ReactNode
  onClick?: (event: ReactMouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
  'aria-label'?: string
  title?: string
}): ReactNode {
  const variant = props.variant ?? 'ghost'
  return (
    <button
      type="button"
      aria-label={props['aria-label']}
      title={props.title}
      className={clsx(css.actionButton, css[variant], css[props.size === 'sm' ? 'sm' : 'md'], css.btnSize, props.className)}
      style={{ height: props.size === 'sm' ? 28 : 32, padding: '0 9px', width: 'auto' }}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  )
}

export function Notice(props: {
  kind?: 'loading' | 'empty' | 'info' | 'error'
  tone?: 'page'
  children?: ReactNode
}): ReactNode {
  return (
    <div className={clsx(css.notice, props.kind === 'error' && css.error)} role={props.kind === 'error' ? 'alert' : 'status'}>
      {props.children}
    </div>
  )
}

export function LoadingIndicator(props: { label?: string, inline?: boolean }): ReactNode {
  return (
    <span className={css.loading}>
      <span>{props.label ?? ''}</span>
    </span>
  )
}
