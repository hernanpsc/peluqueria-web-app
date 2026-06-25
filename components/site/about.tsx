import Image from 'next/image'
import { Heart, Award, Users, Sparkles } from 'lucide-react'
import { SITE } from '@/lib/config'
import { Reveal } from './reveal'

const values = [
  { icon: Award, title: 'Calidad premium', text: 'Productos de primeras marcas y técnicas actualizadas.' },
  { icon: Heart, title: 'Atención personalizada', text: 'Escuchamos lo que querés y lo hacemos realidad.' },
  { icon: Users, title: 'Unisex', text: 'Especialistas en cabello de mujeres y hombres.' },
  { icon: Sparkles, title: 'Experiencia', text: 'Más de 15 años cuidando la imagen de nuestros clientes.' },
]

const stats = [
  { value: '15+', label: 'Años de trayectoria' },
  { value: '12k+', label: 'Clientes felices' },
  { value: '8', label: 'Estilistas expertos' },
]

export function About() {
  return (
    <section id="nosotros" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/gallery/about-salon.png"
                alt={`Equipo de ${SITE.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden grid-cols-3 gap-6 rounded-xl border border-border bg-card p-6 shadow-xl sm:-right-6 sm:grid">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-heading text-3xl font-semibold text-gold-foreground">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs leading-tight text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-gold-foreground/70">
                <span className="h-px w-8 bg-gold" aria-hidden />
                Sobre Nosotros
              </span>
              <h2 className="mt-4 font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
                Un salón donde tu estilo es la prioridad
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  {SITE.name} nació con una idea simple: que cada persona salga del
                  salón sintiéndose la mejor versión de sí misma. Lo que empezó como
                  un pequeño estudio hoy es un espacio de referencia en {SITE.city}.
                </p>
                <p>
                  Nuestro equipo se capacita constantemente en las últimas tendencias
                  de corte, color y barbería. Combinamos técnica, productos de alta
                  gama y una atención cálida y personalizada para cada cliente.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 80} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-gold-foreground">
                    <v.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-medium text-foreground">{v.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {v.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
