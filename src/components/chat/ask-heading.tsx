"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

const PHRASES = [
  "Ask me anything",
  "Ask about my stack",
  "Ask what I'm playing",
  "Ask how I started",
];
const EVERY_MS = 3000;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Letters roll in from below with a blur, staggered; the old phrase lifts out.
const phrase = {
  enter: {},
  shown: { transition: { staggerChildren: 0.022 } },
  exit: {
    opacity: 0,
    y: -8,
    filter: "blur(3px)",
    transition: { duration: 0.18, ease: EASE_OUT },
  },
} satisfies Variants;

const letter = {
  enter: { opacity: 0, y: 10, filter: "blur(4px)" },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.32, ease: EASE_OUT },
  },
} satisfies Variants;

/**
 * The chat card's heading. While the chat is empty it cycles through a few
 * prompts; once a conversation starts it settles on "Ask me anything".
 * Screen readers always get the plain heading.
 */
export function AskHeading({ cycling }: { cycling: boolean }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const active = cycling && !reduced;

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      // Skip a beat while the tab is hidden so it doesn't race on return.
      if (!document.hidden) setIndex((i) => (i + 1) % PHRASES.length);
    }, EVERY_MS);
    return () => clearInterval(id);
  }, [active]);

  const text = PHRASES[active ? index : 0];

  return (
    <h2 aria-label={PHRASES[0]} className="font-semibold tracking-tight">
      <span aria-hidden className="relative flex">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={text}
            variants={phrase}
            initial="enter"
            animate="shown"
            exit="exit"
            className="flex whitespace-pre"
          >
            {Array.from(text).map((char, i) => (
              <motion.span key={i} variants={letter} className="inline-block">
                {char}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </span>
    </h2>
  );
}
