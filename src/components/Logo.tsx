import { cn } from '@/lib/cn'
import { siteConfig } from '@/config/siteConfig'
import logoMark from '@/assets/brand/vexana-logo.webp'

interface LogoProps {
  /** dark = for dark backgrounds (white text); light = for light backgrounds (dark text). */
  variant?: 'dark' | 'light'
  className?: string
  /** Show the company name beside the mark. */
  showWordmark?: boolean
}

/**
 * Official VEXANA logo mark with the company name.
 * To update the mark, replace src/assets/brand/vexana-logo.webp (source: vexana-logo-source.png).
 */
export default function Logo({ variant = 'dark', className, showWordmark = true }: LogoProps) {
  const [primary, secondary] = siteConfig.logoLines
  return (
    <span className={cn('inline-flex items-center gap-2.5 sm:gap-3', className)}>
      <img src={logoMark} alt="" width={213} height={160} decoding="async" className="h-10 w-auto shrink-0 lg:h-11" />
      {showWordmark && (
        <span className="flex flex-col leading-tight">
          <span className={cn('font-display text-[0.95rem] font-bold tracking-wide sm:text-base', variant === 'dark' ? 'text-white' : 'text-ink')}>
            {primary}
          </span>
          <span className={cn('font-display text-[0.72rem] font-medium tracking-wide sm:text-[0.8rem]', variant === 'dark' ? 'text-muted' : 'text-muted-dark')}>
            {secondary}
          </span>
        </span>
      )}
    </span>
  )
}
