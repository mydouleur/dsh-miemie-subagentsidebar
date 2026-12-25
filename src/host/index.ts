import { mountLiveRoute } from './live-route.ts'

export const name = 'dsh-miemie-subagentsidebar'

interface HostContext {
  effect(callback: () => unknown | (() => void), label?: string): void
  inject(services: string[], callback: (ctx: HostContext) => void): void
  get(name: string): unknown
}

export function apply(ctx: HostContext): void {
  // Register only while webServer exists; cleanup disposes the route on unload/HMR.
  // Pass the ROOT ctx to mountLiveRoute so ctx.get('subagents'/'sessions') reads from root service scope.
  ctx.inject(['webServer'], (host) => {
    const webServer = (host as unknown as { webServer?: { register: (route: never) => () => void } }).webServer
    if (webServer === undefined) return
    ctx.effect(() => mountLiveRoute(ctx, webServer as never), `${name}: live route`)
  })
}
