import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MAPS_EMBED, MAPS_LINK, SITE } from '@/lib/config'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export function Location() {
  return (
    <section id="ubicacion" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ubicación"
          title="Visitanos en Recoleta"
          description="Un espacio pensado para que disfrutes cada visita. Te esperamos."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-8">
              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-gold-foreground">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <h3 className="font-medium text-card-foreground">Dirección</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {SITE.address.street}
                    <br />
                    {SITE.city}, {SITE.address.region}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-gold-foreground">
                  <Clock className="size-5" />
                </span>
                <div>
                  <h3 className="font-medium text-card-foreground">Horarios</h3>
                  <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                    {SITE.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4">
                        <span>{h.day}</span>
                        <span className="text-foreground">{h.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-gold-foreground">
                  <Phone className="size-5" />
                </span>
                <div>
                  <h3 className="font-medium text-card-foreground">Contacto</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="hover:text-gold-foreground">
                      {SITE.phone}
                    </a>
                    <br />
                    <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1 hover:text-gold-foreground">
                      <Mail className="size-3.5" /> {SITE.email}
                    </a>
                  </p>
                </div>
              </div>

              <Button
                render={<a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" />}
                size="lg"
                className="mt-auto h-12 gap-2 bg-gold text-base text-gold-foreground hover:bg-gold/90"
              >
                <Navigation className="size-5" />
                Cómo llegar
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="h-full min-h-[360px] overflow-hidden rounded-2xl border border-border">
              <iframe
                src={MAPS_EMBED}
                title={`Mapa de ${SITE.name}`}
                className="h-full min-h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
