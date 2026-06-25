'use client'

import { useEffect, useState } from 'react'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { cn } from '@/lib/utils'

const PER_VIEW = 3

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const pages = Math.ceil(testimonials.length / PER_VIEW)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % pages), 5000)
    return () => clearInterval(id)
  }, [paused, pages])

  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonios"
          title="Lo que dicen nuestros clientes"
          description="Miles de personas confían en nosotros para verse y sentirse bien."
        />

        <div
          className="mt-16 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {Array.from({ length: pages }).map((_, page) => (
              <div
                key={page}
                className="grid w-full shrink-0 gap-6 px-0.5 md:grid-cols-3"
              >
                {testimonials
                  .slice(page * PER_VIEW, page * PER_VIEW + PER_VIEW)
                  .map((t) => (
                    <figure
                      key={t.name}
                      className="flex h-full flex-col rounded-xl border border-border bg-card p-7"
                    >
                      <Quote className="size-8 text-gold" aria-hidden />
                      <blockquote className="mt-4 flex-1 leading-relaxed text-card-foreground">
                        “{t.text}”
                      </blockquote>
                      <div className="mt-6 flex items-center gap-0.5" aria-label={`${t.rating} de 5 estrellas`}>
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className={cn(
                              'size-4',
                              s < t.rating
                                ? 'fill-gold text-gold'
                                : 'text-border',
                            )}
                          />
                        ))}
                      </div>
                      <figcaption className="mt-4 border-t border-border pt-4">
                        <div className="font-medium text-foreground">{t.name}</div>
                        <div className="text-sm text-muted-foreground">{t.role}</div>
                      </figcaption>
                    </figure>
                  ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, p) => (
            <button
              key={p}
              type="button"
              onClick={() => setIndex(p)}
              aria-label={`Ver testimonios página ${p + 1}`}
              className={cn(
                'h-2 rounded-full transition-all',
                p === index ? 'w-8 bg-gold' : 'w-2 bg-border hover:bg-muted-foreground',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
