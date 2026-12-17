"use client";

import { useRef } from "react";
import { AA_PATHS, AA_VIEWBOX } from "@/components/brand/aa-mark";
import { gsap, useGSAP } from "@/lib/gsap";

const SEEN_KEY = "aa-intro-seen";
/** Fired when the intro starts handing over to the page (the hero entrance listens). */
export const INTRO_REVEAL = "aa-intro:reveal";

/**
 * Runs in <head> before first paint: a first visit (and no reduced-motion
 * preference) sets html[data-intro="play"], which shows the overlay below.
 * Returning visitors never see it, so there's no flash either way.
 */
export const introScript = `try{if(!localStorage.getItem("${SEEN_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="play"}catch(e){}`;

export const isIntroPlaying = () =>
  typeof document !== "undefined" &&
  document.documentElement.dataset.intro === "play";

/**
 * First-load intro: the double-A draws as a hairline, fills, catches one
 * green glint, then flies into its place in the profile card
 * ([data-aa-target]) while the page fades in behind it. Click, scroll or any
 * key skips it.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !isIntroPlaying()) return;
      const html = document.documentElement;
      const mark = el.querySelector<SVGSVGElement>("[data-mark]")!;
      const bg = el.querySelector<HTMLElement>("[data-bg]")!;
      const target = document.querySelector<HTMLElement>("[data-aa-target]");

      let revealed = false;
      const reveal = () => {
        if (revealed) return;
        revealed = true;
        window.dispatchEvent(new Event(INTRO_REVEAL));
      };

      const SKIP = ["pointerdown", "wheel", "touchstart", "keydown"] as const;
      let out: gsap.core.Timeline | undefined;
      const finish = () => {
        tl.kill();
        out?.kill();
        reveal();
        try {
          localStorage.setItem(SEEN_KEY, "1");
        } catch {}
        delete html.dataset.intro;
        for (const e of SKIP) window.removeEventListener(e, finish);
      };
      for (const e of SKIP)
        window.addEventListener(e, finish, { passive: true });

      const handOff = () => {
        const from = mark.getBoundingClientRect();
        let to = target?.getBoundingClientRect();
        if (to && to.width > 0 && to.bottom > 0 && to.top < innerHeight) {
          // The hero entrance holds the card 16px low until it plays; aim for where it lands.
          const hero = target!.closest<HTMLElement>("[data-hero]");
          const dy = hero ? Number(gsap.getProperty(hero, "y")) || 0 : 0;
          to = new DOMRect(to.left, to.top - dy, to.width, to.height);
        } else {
          to = undefined;
        }
        reveal();
        out = gsap.timeline({ onComplete: finish });
        out.to(bg, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0.25);
        if (to) {
          out.to(
            mark,
            {
              x: to.left - from.left,
              y: to.top - from.top,
              scale: to.width / from.width,
              transformOrigin: "0 0",
              duration: 0.95,
              ease: "power3.inOut",
            },
            0,
          );
        } else {
          out.to(mark, { opacity: 0, scale: 0.92, duration: 0.5 }, 0);
        }
      };

      const tl = gsap.timeline({ delay: 0.25 });
      tl.fromTo(
        "[data-line]",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.inOut",
          stagger: 0.16,
        },
      )
        .to(
          "[data-fill]",
          { opacity: 1, duration: 0.5, ease: "power1.out" },
          "-=0.2",
        )
        .to("[data-line]", { opacity: 0, duration: 0.4 }, "<0.2")
        .fromTo(
          "[data-band]",
          { x: -18 },
          { x: 54, duration: 0.9, ease: "power2.inOut" },
          "-=0.25",
        )
        .call(handOff, [], "-=0.1");

      return () => {
        for (const e of SKIP) window.removeEventListener(e, finish);
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] hidden place-items-center [html[data-intro=play]_&]:grid"
    >
      <div data-bg className="absolute inset-0 bg-page" />
      <svg
        data-mark
        viewBox={AA_VIEWBOX}
        className="relative w-[min(42vw,240px)] overflow-visible text-foreground"
      >
        <defs>
          <linearGradient
            id="aa-glint"
            x1="0"
            x2="1"
            gradientTransform="rotate(20 .5 .5)"
          >
            <stop offset="0" stopColor="var(--brand)" stopOpacity="0" />
            <stop offset=".5" stopColor="var(--brand)" stopOpacity=".9" />
            <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
          <clipPath id="aa-clip">
            {AA_PATHS.map((d) => (
              <path key={d} d={d} />
            ))}
          </clipPath>
        </defs>
        <g data-fill fill="currentColor" opacity="0">
          {AA_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth=".4"
          strokeLinejoin="miter"
        >
          {AA_PATHS.map((d) => (
            <path
              key={d}
              data-line
              d={d}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
            />
          ))}
        </g>
        <g clipPath="url(#aa-clip)">
          <rect
            data-band
            x="0"
            y="0"
            width="14"
            height="32"
            fill="url(#aa-glint)"
          />
        </g>
      </svg>
    </div>
  );
}
