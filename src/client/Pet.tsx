/**
 * The pet itself: a CSS-drawn kitten in the shell.overlay floating layer.
 * Idle loafing (blink, tail, periodic nap/stretch), a persistent "思考中 ···"
 * thought bubble while the harness thinks, a sweat drop while tools run, a
 * drooped worried pose on error, and a celebration pop (hearts + note) when a
 * busy phase completes. Draggable anywhere on the viewport, clickable for
 * reactions. All state is local; the only outside data is the folded
 * PetStatusSnapshot polled from the petStatus Remote.
 *
 * @module @deepseek-ai/dsh-client-ui-pet/Pet
 */
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { PetStatusSnapshot } from '@deepseek-ai/dsh-host-pet-status/types'
import { sayWorking } from './speak.ts'

export interface PetViewProps {
  /** Fetch the latest folded pet status. */
  status: () => Promise<PetStatusSnapshot>
}

interface Heart {
  readonly id: number
  readonly dx: number
}

/** Module-scoped fold bookkeeping: survives re-renders, resets per page load. */
let heartSeq = 0
let lastDoneSeq = 0
let lastErrSeq = 0
let lastMode = 'idle'

/** The desktop pet, one occupant of the shell.overlay floating layer. */
export function PetView({ status }: PetViewProps) {
  const [bubble, setBubble] = useState<{ text: string; below: boolean } | null>(null)
  const [hearts, setHearts] = useState<Heart[]>([])
  const [drag, setDrag] = useState<{ sx: number; sy: number; px: number; py: number } | null>(null)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const [land, setLand] = useState(0)
  const [n, setN] = useState(0)
  const [mode, setMode] = useState('idle')

  const dropHearts = (count: number) => {
    const out: Heart[] = []
    for (let i = 0; i < count; i++) {
      heartSeq += 1
      out.push({ id: heartSeq, dx: ((heartSeq * 7 + i * 29) % 41) - 20 })
    }
    setHearts((prev) => [...prev, ...out].slice(-8))
  }

  const say = (text: string, below = false) => {
    setN((v) => v + 1)
    setBubble({ text, below })
  }

  /** Timestamp of the previous tap; a tap within 350 ms is a double-click. */
  const lastTap = useRef(0)

  const onTap = () => {
    const now = Date.now()
    if (now - lastTap.current < 350) {
      // Double-click: the pet speaks "我正在工作呢" and celebrates.
      lastTap.current = 0
      sayWorking()
      say('我正在工作呢', mode === 'thinking' || mode === 'working')
      dropHearts(3)
      setLand((v) => v + 1)
    } else {
      // Single click: a quiet heart, no voice.
      lastTap.current = now
      dropHearts(1)
    }
  }

  useEffect(() => {
    const poll = async () => {
      try {
        const s = await status()
        if (s == null || typeof s.mode !== 'string') return
        if (s.doneSeq > lastDoneSeq) {
          lastDoneSeq = s.doneSeq
          dropHearts(3)
          setLand((v) => v + 1)
        } else if (s.errSeq > lastErrSeq) {
          lastErrSeq = s.errSeq
          setLand((v) => v + 1)
        }
        lastMode = s.mode
        setMode(s.mode)
      } catch {
        // A transient poll failure leaves the pet in its last mood.
      }
    }
    void poll()
    const id = setInterval(() => { void poll() }, 350)
    return () => clearInterval(id)
  }, [status])

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    let rect: DOMRect | null = null
    try {
      rect = e.currentTarget.getBoundingClientRect()
    } catch {
      rect = null
    }
    const px = rect ? rect.left : e.clientX - 40
    const py = rect ? rect.top : e.clientY - 40
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Pointer capture is best-effort; dragging still works over the pet.
    }
    setDrag({ sx: e.clientX, sy: e.clientY, px, py })
  }

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag == null) return
    setPos({ x: drag.px + (e.clientX - drag.sx), y: drag.py + (e.clientY - drag.sy) })
  }

  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (drag == null) return
    const dist = Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy)
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // No capture held; nothing to release.
    }
    setDrag(null)
    if (dist < 8) {
      onTap()
    } else {
      setN((v) => v + 1)
      setLand((v) => v + 1)
      say('嗯！这里风水不错～', mode === 'thinking' || mode === 'working')
      dropHearts(1)
    }
  }

  const rootStyle: CSSProperties = pos
    ? {
        left: `clamp(0px, ${pos.x}px, calc(100vw - 190px))`,
        top: `clamp(0px, ${pos.y}px, calc(100vh - 175px))`,
        right: 'auto',
        bottom: 'auto',
      }
    : { right: '16px', bottom: '16px', left: 'auto', top: 'auto' }

  const cls = 'dpet dpet--' + mode + (drag ? ' dpet--dragging' : '') + (land ? ' dpet--land' : '')

  return (
    <div
      className={cls}
      style={rootStyle}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {bubble ? (
        <div className={'dpet-bubble' + (bubble.below ? ' dpet-bubble--below' : '')} key={'b' + n} onAnimationEnd={() => setBubble(null)}>
          {bubble.text}
        </div>
      ) : null}
      {hearts.map((h) => (
        <div
          key={'h' + h.id}
          className="dpet-heart"
          style={{ left: `calc(50% + ${h.dx}px)` }}
          onAnimationEnd={() => setHearts((prev) => prev.filter((x) => x.id !== h.id))}
        />
      ))}
      <div className="dpet-sweat" />
      <div className="dpet-sleepy-bubble dpet-sleepy-bubble--1" />
      <div className="dpet-sleepy-bubble dpet-sleepy-bubble--2" />
      <div className="dpet-sleepy-bubble dpet-sleepy-bubble--3" />
      <div className="dpet-cat">
        <div className="dpet-move" onAnimationEnd={() => setLand(0)}>
          <div className="dpet-stretch">
            <div className="dpet-tail" />
            <div className="dpet-body">
              <div className="dpet-stripe" />
              <div className="dpet-stripe" />
              <div className="dpet-stripe" />
              <div className="dpet-belly" />
            </div>
            <div className="dpet-head">
              <div className="dpet-ear dpet-ear--l" />
              <div className="dpet-ear dpet-ear--r" />
              <div className="dpet-headstripe" />
              <div className="dpet-eye dpet-eye--l"><div className="dpet-pupil" /></div>
              <div className="dpet-eye dpet-eye--r"><div className="dpet-pupil" /></div>
              <div className="dpet-blush dpet-blush--l" />
              <div className="dpet-blush dpet-blush--r" />
              <div className="dpet-whiskers dpet-whiskers--l" />
              <div className="dpet-whiskers dpet-whiskers--r" />
              <div className="dpet-nose" />
              <div className="dpet-mouthline" />
              <div className="dpet-mouth" />
              <div className="dpet-sleep">
                <div className="dpet-sleep-eye dpet-sleep-eye--l" />
                <div className="dpet-sleep-eye dpet-sleep-eye--r" />
                <div className="dpet-zzz">z Z</div>
              </div>
            </div>
            <div className="dpet-paws">
              <div className="dpet-paw dpet-paw--l" />
              <div className="dpet-paw dpet-paw--r" />
            </div>
          </div>
        </div>
      </div>
      <div className="dpet-shadow" />
    </div>
  )
}
