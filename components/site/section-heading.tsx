import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
  invert?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  invert = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      <span
        className={cn(
          'flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em]',
          invert ? 'text-gold' : 'text-gold-foreground/70',
        )}
      >
        <span className="h-px w-8 bg-gold" aria-hidden />
        {eyebrow}
      </span>
      <h2
        className={cn(
          'font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl',
          invert ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'max-w-2xl text-base leading-relaxed text-pretty sm:text-lg',
            invert ? 'text-primary-foreground/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
