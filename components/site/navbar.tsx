'use client'

import { useEffect, useState } from 'react'
import { Menu, X, Scissors } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BOOKING_URL, SITE } from '@/lib/config'
import { cn } from '@/lib/utils'

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#transformaciones', label: 'Antes y Después' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#faq', label: 'FAQ' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border/60 bg-background/85 backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className={cn(
            'flex items-center gap-2 font-heading text-xl font-semibold tracking-tight transition-colors',
            scrolled ? 'text-foreground' : 'text-primary-foreground',
          )}
        >
          <Scissors className="size-5 text-gold" aria-hidden />
          {SITE.shortName}
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-gold',
                scrolled ? 'text-muted-foreground' : 'text-primary-foreground/80',
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button
            render={<a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" />}
            className="bg-gold text-gold-foreground hover:bg-gold/90"
          >
            Reservar Turno
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          className={cn(
            'inline-flex size-10 items-center justify-center rounded-md transition-colors lg:hidden',
            scrolled || open ? 'text-foreground' : 'text-primary-foreground',
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-x-0 top-16 bottom-0 z-40 origin-top bg-background px-6 pt-6 transition-all duration-300 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <div className="flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-border/60 py-4 font-heading text-2xl text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
        <Button
          render={<a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" />}
          size="lg"
          className="mt-8 h-12 w-full bg-gold text-base text-gold-foreground hover:bg-gold/90"
        >
          Reservar Turno
        </Button>
      </div>
    </header>
  )
}
