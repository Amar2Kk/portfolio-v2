'use client'

import { useRef } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap'

/**
 * Runs the page's animations from data attributes, so the markup can stay in
 * server components:
 *
 * - `data-hero`            hero root, entered once on load
 *   - `data-hero-name`     each line of the big name, split into characters
 *   - `data-hero-fade`     the rest of the hero, faded up after the name
 * - `data-reveal="lines"`  text revealed line by line when scrolled into view
 * - `data-reveal="chars"`  text revealed character by character
 * - `data-count`           a number counted up from 0 when scrolled into view
 * - `data-draw`            a rule drawn left to right when scrolled into view
 * - `data-progress`        a vertical rule that fills as its parent scrolls past
 * - `data-stack-card`      sticky cards; each recedes as the next slides over it
 *
 * With reduced motion nothing animates and everything is shown as is.
 */
export function PageMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root)

        // Hero entrance: name characters rise out of their masks, then the rest.
        const hero = q('[data-hero]')[0]
        if (hero) {
          const nameSplits = q('[data-hero-name]').map((line) =>
            SplitText.create(line, { type: 'chars', mask: 'chars' }),
          )
          gsap
            .timeline({ defaults: { ease: 'expo.out' } })
            .set(hero, { autoAlpha: 1 })
            .from(
              nameSplits.flatMap((split) => split.chars),
              {
                yPercent: 115,
                duration: 1.5,
                stagger: 0.04,
              },
            )
            .from(
              q('[data-hero-fade]'),
              { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08 },
              '-=1.1',
            )
            .add(() => nameSplits.forEach((split) => split.revert()))

          // As the hero scrolls away, the name drifts up and fades back.
          gsap.to(q('[data-hero-name-wrap]'), {
            yPercent: -18,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        }

        q('[data-reveal="lines"]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 1.1,
                stagger: 0.08,
                ease: 'expo.out',
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                onComplete: () => self.revert(),
              }),
          })
        })

        q('[data-reveal="chars"]').forEach((el) => {
          // Gradient text (.text-aurora) can't be split: its fill is clipped to the
          // parent's text, so split letters would vanish. It fades up after the rest.
          const unsplit = el.querySelectorAll('.text-aurora')
          SplitText.create(el, {
            type: 'words,chars',
            mask: 'chars',
            autoSplit: true,
            ignore: '.text-aurora',
            onSplit: (self) => {
              const tl = gsap
                .timeline({
                  scrollTrigger: { trigger: el, start: 'top 85%', once: true },
                  onComplete: () => self.revert(),
                })
                .from(self.chars, {
                  yPercent: 115,
                  duration: 1.2,
                  stagger: 0.025,
                  ease: 'expo.out',
                })
              if (unsplit.length) {
                tl.from(
                  unsplit,
                  { yPercent: 30, autoAlpha: 0, duration: 1.2, ease: 'expo.out' },
                  '-=0.9',
                )
              }
              return tl
            },
          })
        })

        q('[data-count]').forEach((el) => {
          gsap.from(el, {
            textContent: 0,
            duration: 1.8,
            ease: 'power3.out',
            snap: { textContent: 1 },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        q('[data-draw]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          })
        })

        q('[data-progress]').forEach((el) => {
          gsap.from(el, {
            scaleY: 0,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top 60%',
              end: 'bottom 60%',
              scrub: true,
            },
          })
        })

        const cards = q('[data-stack-card]')
        cards.forEach((card, i) => {
          const next = cards[i + 1]
          if (!next) return
          gsap.to(card.firstElementChild, {
            scale: 0.92,
            opacity: 0.35,
            ease: 'none',
            scrollTrigger: {
              trigger: next,
              start: 'top bottom',
              end: 'top 15%',
              scrub: true,
            },
          })
        })

        // Fonts can change line breaks after the first measure.
        document.fonts?.ready.then(() => ScrollTrigger.refresh())
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return <div ref={root}>{children}</div>
}
