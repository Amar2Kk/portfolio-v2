'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { cn } from '@/lib/utils'

const motionQuery = '(prefers-reduced-motion: no-preference)'

/** True when the visitor allows motion. False on the server and before hydration. */
function useMotionOk() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(motionQuery)
      query.addEventListener('change', onChange)
      return () => query.removeEventListener('change', onChange)
    },
    () => window.matchMedia(motionQuery).matches,
    () => false,
  )
}

/**
 * A decorative animated background in three layers, each a fallback for the
 * one above it:
 *
 * 1. `embed`: the live backgrounds.supply animation in an iframe. Sharp at
 *    any size, with a cursor effect on mouse devices. Mounted after
 *    hydration and faded in once it has loaded.
 * 2. A self-hosted MP4 loop, landscape or portrait to match the screen. It
 *    plays until the embed shows, and stays if the embed never loads.
 * 3. A still frame, which is all that shows under reduced motion.
 *
 * Expects `<video>.mp4`, `<video>.jpg`, `<video>-portrait.mp4` and
 * `<video>-portrait.jpg` in `public/`.
 */
export function AnimatedBackground({
  embed,
  video,
  veil = 'top',
  lazy = false,
  className,
}: {
  embed: string
  video: string
  /** `top` dims from the top for text over the middle (the hero); `horizon` fades the top edge into the page and dims the bottom (a glow along the bottom edge). */
  veil?: 'top' | 'horizon'
  /** For backgrounds further down the page: load the video and embed only when near. */
  lazy?: boolean
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const motionOk = useMotionOk()
  const [embedShown, setEmbedShown] = useState(false)

  // The video plays only while on screen, with motion allowed, and until the
  // live embed has taken over.
  useEffect(() => {
    const el = videoRef.current
    if (!el || !motionOk || embedShown) {
      el?.pause()
      return
    }
    // React sets `muted` only as a property; iOS needs to see it to autoplay.
    el.muted = true
    el.defaultMuted = true
    el.setAttribute('muted', '')

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {})
      else el.pause()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [motionOk, embedShown])

  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
    >
      {/* The moving layers. With the horizon veil on phones they fill only the lower
          part of the section, so the glow sits below the text instead of behind it. */}
      <div className={cn('absolute inset-0', veil === 'horizon' && 'top-[35%] md:top-0')}>
        <picture>
          <source media="(orientation: portrait)" srcSet={`${video}-portrait.jpg`} />
          <img src={`${video}.jpg`} alt="" className="absolute inset-0 size-full object-cover" />
        </picture>

        {motionOk && (
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            muted
            loop
            playsInline
            preload={lazy ? 'none' : 'auto'}
          >
            <source
              media="(orientation: portrait)"
              src={`${video}-portrait.mp4`}
              type="video/mp4"
            />
            <source src={`${video}.mp4`} type="video/mp4" />
          </video>
        )}

        {motionOk && (
          <iframe
            src={embed}
            title="Animated background"
            tabIndex={-1}
            loading={lazy ? 'lazy' : undefined}
            // The embed paints a moment after its load event, so wait before the fade.
            onLoad={() => setTimeout(() => setEmbedShown(true), 400)}
            className={cn(
              'absolute inset-0 size-full border-0 transition-opacity duration-1000 pointer-fine:pointer-events-auto',
              embedShown ? 'opacity-100' : 'opacity-0',
            )}
          />
        )}
        {veil === 'horizon' && (
          // Softens the top edge of the lowered layers on phones.
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent md:hidden" />
        )}
      </div>

      {veil === 'top' ? (
        <>
          {/* Keeps text readable over bright frames. */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/20 via-45% to-background" />
          {/* Phones show a brighter part of the frame, so dim it a little more. */}
          <div className="absolute inset-0 bg-background/30 md:hidden" />
        </>
      ) : (
        <>
          {/* Blends the top edge into the section above. */}
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background to-transparent" />
          {/* Keeps the footer readable over the brightest part of the glow. */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background/80 to-transparent" />
        </>
      )}
    </div>
  )
}
