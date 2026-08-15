/**
 * Desktop-pet status gateway, node half. Folds harness agent activity —
 * `agent/status`, `llm/stream`, `tools/execute`, `agent/error` — into one
 * JSON snapshot the browser pet polls over the Remote gateway: idle,
 * thinking (a model stream is live), working (a tool is dispatching), or
 * error (a phase failed), plus monotonic completion/error counters the pet
 * uses to announce "done".
 *
 * The fold is process-wide: any live agent's activity moves the pet, and a
 * busy phase settling (every stream and tool closed, no agent running) is one
 * completion. The pet lives in the frame overlay, so it watches the whole
 * harness rather than one session.
 *
 * @module @deepseek-ai/dsh-host-pet-status
 */
import type { Context } from '@deepseek-ai/cordis'
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'
import type { PetMode, PetStatusSnapshot } from './types.ts'

export type * from './types.ts'

const DONE_NOTES = ['任务完成！', '搞定啦！', '圆满收工！', '一切顺利～', '完工！']

/**
 * Loose cordis event registration. The folded events carry live objects
 * (Agent, dispatch records) that must never cross the Remote boundary; the
 * listeners below read only the leaf fields they need and forward nothing.
 */
type LooseOn = (name: string, listener: (...args: unknown[]) => unknown) => () => void

/** Folds the whole process's agent activity into a single pet mood. */
export class PetStatusGateway extends TypertRemoteService {
  private agentStatus: 'idle' | 'running' = 'idle'
  private streams = 0
  private tools = 0
  private phaseErr = false
  private doneSeq = 0
  private errSeq = 0
  private lastToolEnd = 0

  constructor(ctx: Context) {
    super(ctx, 'petStatus')
    const on = ctx.on.bind(ctx) as LooseOn

    on('agent/status', (payload) => {
      const status = (payload as { status?: string }).status
      const next = status === 'running' ? 'running' : 'idle'
      if (next === 'idle') {
        // Safety net: an idle agent cannot hold live model streams or tool
        // dispatches, so reset leaked counters (e.g. a stream whose consumer
        // never drained it) — otherwise the pet would stay "thinking"
        // forever after one aborted or unconsumed model call.
        this.streams = 0
        this.tools = 0
      }
      const wasBusy = this.isBusy()
      if (next === 'running' && this.agentStatus !== 'running') this.phaseErr = false
      this.agentStatus = next
      if (wasBusy && !this.isBusy()) {
        if (this.phaseErr) this.errSeq += 1
        else this.doneSeq += 1
      }
    })

    on('agent/error', () => {
      this.phaseErr = true
    })

    on('llm/stream', (_options, next) => {
      this.streams += 1
      const gateway = this
      let iter: AsyncIterable<unknown>
      try {
        iter = (next as () => AsyncIterable<unknown>)()
      } catch (error) {
        this.streams -= 1
        throw error
      }
      return (async function* wrapped(): AsyncGenerator<unknown> {
        try {
          for await (const chunk of iter) yield chunk
        } finally {
          gateway.streams -= 1
        }
      })()
    })

    on('tools/execute', async (_exec, next) => {
      this.tools += 1
      try {
        return await (next as () => Promise<unknown>)()
      } finally {
        this.tools -= 1
        this.lastToolEnd = Date.now()
      }
    })
  }

  /** Current folded pet mood and completion counters. */
  @Remote('status')
  status(): PetStatusSnapshot {
    // A tool dispatch is a short burst; linger it so a slow client poll can
    // still observe "working" instead of missing it entirely.
    const toolLinger = Date.now() - this.lastToolEnd < 600
    let mode: PetMode = 'idle'
    if (this.phaseErr && this.isBusy()) mode = 'error'
    else if (this.streams > 0) mode = 'thinking'
    else if (this.isBusy() || toolLinger) mode = 'working'
    return {
      mode,
      doneSeq: this.doneSeq,
      errSeq: this.errSeq,
      doneNote: DONE_NOTES[this.doneSeq % DONE_NOTES.length] ?? '任务完成！',
    }
  }

  private isBusy(): boolean {
    return this.agentStatus === 'running' || this.streams > 0 || this.tools > 0
  }
}

export default PetStatusGateway
