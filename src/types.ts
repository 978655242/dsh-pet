/**
 * Desktop-pet status vocabulary, shared by the node half (fold) and the
 * browser half (mood). JSON-only shapes: the typert gateway codes and the
 * pet reads these across the Remote boundary.
 *
 * @module @deepseek-ai/dsh-host-pet-status/types
 */

/** The pet's live mood, folded from harness agent activity. */
export type PetMode = 'idle' | 'thinking' | 'working' | 'error'

/** Point-in-time pet status returned by the petStatus Remote. */
export interface PetStatusSnapshot {
  readonly mode: PetMode
  /** Clean completions since boot (a busy phase settled). */
  readonly doneSeq: number
  /** Failed phases since boot. */
  readonly errSeq: number
  /** Human-readable note for the latest completion. */
  readonly doneNote: string
}
