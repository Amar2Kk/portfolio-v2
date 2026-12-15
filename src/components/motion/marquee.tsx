'use client'

import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * An endless row of words. It speeds up with scroll velocity and flips
 * direction when you scroll up. Pausable, and still under reduced motion.
 */
export function Marquee({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const [paused, setPaused] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const loop = gsap.to('[data-marquee-track]', {
          xPercent: -50,
          duration: 40,
          ease: 'none',
          repeat: -1,
        })
        tween.current = loop

        let direction = 1
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            if (loop.paused()) return
            direction = self.direction
            const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6)
            gsap
              .timeline()
              .to(loop, { timeScale: direction * (1 + boost), duration: 0.2 })
              .to(loop, { timeScale: direction, duration: 1, ease: 'power2.out' })
          },
        })
      })
      return () => {
        tween.current = null
        mm.revert()
      }
    },
    { scope: root },
  )

  const toggle = () => {
    const loop = tween.current
    if (!loop) return
    if (loop.paused()) loop.play()
    else loop.pause()
    setPaused(loop.paused())
  }

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-[0.35em] pr-[0.35em] text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-none tracking-[-0.05em]"
        >
          {item}
          <span aria-hidden className="text-brand font-serif font-normal">
            *
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <div ref={root} className="relative overflow-hidden py-10">
      <div data-marquee-track className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        aria-label={paused ? 'Play the skills ticker' : 'Pause the skills ticker'}
        className="absolute right-5 bottom-2 inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-transform hover:scale-105 active:scale-95 motion-reduce:hidden md:right-10"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  )
}
