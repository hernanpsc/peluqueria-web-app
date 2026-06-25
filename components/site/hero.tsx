import Image from 'next/image'
import { Calendar, MessageCircle, Star, MapPin, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BOOKING_URL, SITE, whatsappLink } from '@/lib/config'

const trust = [
  { icon: Star, label: '+1.200 reseñas 5 estrellas' },
  { icon: Sparkles, label: '+15 años de experiencia' },
  { icon: MapPin, label: `Recoleta, ${SITE.city}` },
]

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-screen items-center overflow-hidden">
      <Image
        src="/gallery/hero-salon.png"
        alt={`Interior del salón ${SITE.name}`}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            {SITE.tagline}
          </span>

          <h1
            className="mt-6 font-heading text-5xl font-medium leading-[1.05] text-balance text-white sm:text-6xl lg:text-7xl"
            style={{ animation: 'var(--animate-fade-up)' }}
          >
            Tu mejor versión empieza en la silla correcta
          </h1>

          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-white/80"
            style={{ animation: 'var(--animate-fade-up)', animationDelay: '0.1s' }}
          >
            Cortes, color y estilo de alta gama para mujeres y hombres. Un equipo
            apasionado, productos premium y una atención pensada en cada detalle.
          </p>

          <div
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ animation: 'var(--animate-fade-up)', animationDelay: '0.2s' }}
          >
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
              className="h-12 gap-2 border-white/30 bg-white/10 px-7 text-base text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
            >
              <MessageCircle className="size-5" />
              WhatsApp
            </Button>
          </div>

          <ul
            className="mt-12 flex flex-wrap gap-x-8 gap-y-4"
            style={{ animation: 'var(--animate-fade-in)', animationDelay: '0.35s', animationFillMode: 'both' }}
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-white/85">
                <Icon className="size-4 text-gold" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href="#servicios"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white md:flex"
      >
        Descubrir
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/40 p-1">
          <span className="size-1 animate-bounce rounded-full bg-gold" />
        </span>
      </a>
    </section>
  )
}
