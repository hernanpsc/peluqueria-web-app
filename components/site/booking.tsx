import { Calendar, Clock, Check, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BOOKING_URL, USE_BOOKING_IFRAME, whatsappLink } from '@/lib/config'
import { Reveal } from './reveal'

const perks = [
  'Elegí el servicio, día y horario que prefieras',
  'Recibí la confirmación al instante',
  'Cancelá o reprogramá cuando lo necesites',
]

export function Booking() {
  return (
    <section id="reservar" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-gold/30 bg-primary text-primary-foreground shadow-2xl">
            <div className="grid gap-0 lg:grid-cols-2">
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-gold">
                  <span className="h-px w-8 bg-gold" aria-hidden />
                  Reserva de Turnos
                </span>
                <h2 className="mt-4 font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
                  Reservá tu turno online
                </h2>
                <p className="mt-4 leading-relaxed text-primary-foreground/70">
                  Sin llamadas ni esperas. Gestioná tu turno en segundos a través de
                  nuestro sistema online y asegurá tu lugar con el estilista que prefieras.
                </p>

                <ul className="mt-8 space-y-3">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground">
                        <Check className="size-3.5" />
                      </span>
                      <span className="text-sm text-primary-foreground/85">{perk}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Button
                    render={<a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" />}
                    size="lg"
                    className="h-12 gap-2 bg-gold px-7 text-base text-gold-foreground hover:bg-gold/90"
                  >
                    <Calendar className="size-5" />
                    Reservar Turno
                  </Button>
                  <Button
                    render={<a href={whatsappLink()} target="_blank" rel="noopener noreferrer" />}
                    size="lg"
                    variant="outline"
                    className="h-12 gap-2 border-white/25 bg-white/5 px-7 text-base text-white hover:bg-white/15 hover:text-white"
                  >
                    <MessageCircle className="size-5" />
                    Reservar por WhatsApp
                  </Button>
                </div>
              </div>

              <div className="relative min-h-[320px] border-t border-white/10 lg:border-l lg:border-t-0">
                {USE_BOOKING_IFRAME ? (
                  <iframe
                    src={BOOKING_URL}
                    title="Reservá tu turno"
                    className="h-full min-h-[420px] w-full"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 bg-white/5 p-10 text-center">
                    <span className="flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <Clock className="size-8" />
                    </span>
                    <h3 className="font-heading text-2xl font-medium">
                      Turnos disponibles esta semana
                    </h3>
                    <p className="max-w-xs text-sm text-primary-foreground/65">
                      Hacé clic en “Reservar Turno” y elegí el horario perfecto para vos
                      en nuestro calendario online.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
