'use client'

import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { MoveHorizontal } from 'lucide-react'
import { beforeAfter } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { cn } from '@/lib/utils'

function Slider({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
}) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, x)))
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    updateFromClientX(e.clientX)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    updateFromClientX(e.clientX)
  }
  const onPointerUp = () => {
    dragging.current = false
  }

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[4/5] w-full touch-none overflow-hidden rounded-xl select-none sm:aspect-square"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* After (base) */}
      <Image
        src={after || '/placeholder.svg'}
        alt={afterAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
        draggable={false}
      />
      <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-medium text-gold-foreground">
        Después
      </span>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before || '/placeholder.svg'}
          alt={beforeAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          draggable={false}
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          Antes
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-foreground shadow-lg">
          <MoveHorizontal className="size-5" />
        </div>
      </div>

      <label className="sr-only" htmlFor={`slider-${before}`}>
        Comparar antes y después
      </label>
      <input
        id={`slider-${before}`}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-x-0 bottom-0 z-20 h-11 w-full cursor-ew-resize opacity-0"
        aria-label="Comparar antes y después"
      />
    </div>
  )
}

export function BeforeAfter() {
  const [active, setActive] = useState(0)
  const current = beforeAfter[active]

  return (
    <section
      id="transformaciones"
      className="bg-primary py-24 text-primary-foreground sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Antes y Después"
          title="Transformaciones reales"
          description="Arrastrá la barra central para descubrir el poder de un buen trabajo."
          invert
        />

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Slider
              key={current.title}
              before={current.before}
              after={current.after}
              beforeAlt={`${current.title} antes`}
              afterAlt={`${current.title} después`}
            />
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <div>
              <h3 className="font-heading text-3xl font-medium sm:text-4xl">
                {current.title}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-primary-foreground/70">
                {current.description}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {beforeAfter.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    'flex items-center justify-between rounded-lg border px-5 py-4 text-left transition-colors',
                    i === active
                      ? 'border-gold bg-gold/10 text-primary-foreground'
                      : 'border-white/15 text-primary-foreground/70 hover:border-white/30 hover:text-primary-foreground',
                  )}
                >
                  <span className="font-medium">{item.title}</span>
                  <span
                    className={cn(
                      'text-xs uppercase tracking-wider',
                      i === active ? 'text-gold' : 'text-primary-foreground/40',
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
