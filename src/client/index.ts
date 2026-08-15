/**
 * Desktop-pet surface plugin, browser half: a CSS-drawn kitten parked in the
 * shell.overlay floating layer, visible on every session's page. It polls the
 * petStatus Remote (the host-pet-status node half's fold of harness agent
 * activity) and mirrors the mood: idle loafing, a persistent "思考中 ···"
 * thought bubble while the harness thinks, a sweat drop while tools run, a
 * drooped pose on error, and a celebration pop when a busy phase completes.
 *
 * The stylesheet is injected as one owned <style> tag and removed with the
 * plugin fiber, so a page reload or plugin unload leaves no residue.
 *
 * @module @deepseek-ai/dsh-client-ui-pet/client
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import React from 'react'
// Type-only: pulls the generated Remote API and ctx.remote merge.
import type {} from '@deepseek-ai/dsh-api-remotes/client'
// Value import: the generated client contribution this plugin mounts itself,
// so the pet no longer depends on the in-box api-remotes assembly mounting it.
import petStatusRemote from '@deepseek-ai/dsh-host-pet-status/remote'
// Type-only: pulls the petStatus Remote's client face into the ctx.remote merge.
import type {} from '@deepseek-ai/dsh-host-pet-status/remote'
// Type-only: pulls the ui-layout SlotMap merge (the shell.overlay seat).
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type { PetStatusSnapshot } from '@deepseek-ai/dsh-host-pet-status/types'
import { PetView } from './Pet.tsx'
import { PET_CSS } from './pet.css.ts'

export { PetView } from './Pet.tsx'

/** Required services: the overlay slot and the Remote gateway. */
export const inject = ['slots', 'remote']

/**
 * Client plugin body: mount the petStatus Remote, inject the pet stylesheet,
 * and register the overlay entry.
 * @param ctx - client root context.
 */
export async function apply(ctx: ClientContext): Promise<void> {
  // Self-mount the petStatus namespace: a third-party install carries its own
  // Remote rather than relying on the in-box api-remotes assembly, which a
  // standalone bundle cannot modify.
  const disposeRemote = await ctx.remote.$mount(petStatusRemote)
  ctx.effect(() => disposeRemote, 'ui-pet: petStatus remote')

  ctx.effect(() => {
    const style = document.createElement('style')
    style.setAttribute('data-plugin', 'ui-pet')
    style.textContent = PET_CSS
    document.head.appendChild(style)
    return () => style.remove()
  }, 'ui-pet: styles')

  ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: 'pet-cat', order: 100, label: '桌面宠物·小橘' },
    () => React.createElement(PetView, {
      status: async (): Promise<PetStatusSnapshot> => {
        const result = await ctx.remote.petStatus.status()
        if (!result.ok) throw new Error(`${result.error.code}: ${result.error.message}`)
        return result.value
      },
    }),
  ))
}
