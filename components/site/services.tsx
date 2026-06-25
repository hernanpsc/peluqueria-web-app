import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { BOOKING_URL } from '@/lib/config'
import { services } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export function Services() {
  return (
    <section id="servicios" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Nuestros Servicios"
          title="Todo lo que tu cabello necesita"
          description="Desde un corte preciso hasta la coloración más sofisticada. Profesionales especializados para mujeres y hombres."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.name} delay={(i % 3) * 80} as="article">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-foreground/5"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image || '/placeholder.svg'}
                    alt={service.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-2xl font-medium text-card-foreground">
                      {service.name}
                    </h3>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-gold" />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  {service.price ? (
                    <span className="mt-4 text-sm font-medium text-gold-foreground">
                      {service.price}
                    </span>
                  ) : null}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
