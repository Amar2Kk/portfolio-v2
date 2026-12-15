'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LocalTime } from '@/components/local-time'

const nav = [
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience', wide: true },
  { href: '/#about', label: 'About', wide: true },
  { href: '/#contact', label: 'Contact' },
]

/**
 * Fixed header. Over the dark hero it is plain white text; once the hero has
 * scrolled away (or on pages without one) it becomes a blurred bar in the
 * page's own colours.
 */
export function SiteHeader() {
  const pathname = usePathname()
  const [heroInView, setHeroInView] = useState(true)

  useEffect(() => {
    const hero = document.querySelector('[data-hero]')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting), {
      rootMargin: '-64px 0px 0px 0px',
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  // Only the home page has the dark hero.
  const overHero = pathname === '/' && heroInView

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,color,backdrop-filter] duration-500',
        overHero
          ? 'text-white'
          : 'border-b border-border/60 bg-background/75 text-foreground backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-2 md:px-10">
        <Link
          href="/"
          className="-mx-2 inline-flex min-h-11 items-center px-2 text-sm font-semibold tracking-tight"
        >
          Ammar Abbas
        </Link>
        <span className="hidden font-mono text-xs uppercase md:block">
          <LocalTime />
        </span>
        <nav aria-label="Main">
          <ul className="flex gap-1 text-sm">
            {nav.map((item) => (
              <li key={item.href} className={item.wide ? 'hidden sm:block' : undefined}>
                <Link href={item.href} className="link-draw inline-flex min-h-11 items-center px-2">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
