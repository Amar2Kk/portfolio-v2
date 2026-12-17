"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { INTRO_REVEAL, isIntroPlaying } from "@/components/motion/intro";

/** Entrance motion for the home page: profile column, tiles, and count-ups. */
export function BentoMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // On a first visit the intro covers the page; the hero enters as it hands over.
        const waiting = isIntroPlaying();
        const hero = gsap.from("[data-hero]", {
          opacity: 0,
          y: 16,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.07,
          paused: waiting,
        });

        // Tiles reveal with a CSS scroll-driven animation (globals.css), so
        // nothing touches streamed tiles before they hydrate.

        const countUps = () =>
          gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
            const end = Number(el.dataset.count);
            if (!Number.isFinite(end)) return;
            const n = { v: 0 };
            gsap.to(n, {
              v: end,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
              onUpdate: () => {
                el.textContent = String(Math.round(n.v));
              },
            });
          });

        if (!waiting) return countUps();
        const play = () => {
          hero.play();
          countUps();
        };
        window.addEventListener(INTRO_REVEAL, play, { once: true });
        return () => window.removeEventListener(INTRO_REVEAL, play);
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
