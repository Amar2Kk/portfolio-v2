"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useStreamingText } from "@/components/interior/streaming-text";
import { MiniMarkdown } from "@/components/chat/mini-markdown";
import { cn } from "@/lib/utils";

/** One step of a built-in answer: text that types itself out, a block that
 * rises in, or a list whose items rise in one after another. */
export type RevealStep =
  | { text: string; markdown?: boolean; className?: string }
  | { block: React.ReactNode }
  | {
      items: { key: string; node: React.ReactNode }[];
      as?: "ul" | "div";
      className?: string;
    };

// About 120 characters a second: quick, but readable as it types.
const TOKENS_PER_SECOND = 30;
const RISE = { type: "spring", stiffness: 420, damping: 32, mass: 0.6 } as const;
// How long a rise takes to read as settled, and the gap between list items.
const SETTLE_MS = 260;
const STAGGER_S = 0.05;

/** Calls `onDone` once, `ms` after mount. A timer rather than Motion's
 * onAnimationComplete, which isn't reliable for these springs. */
function useDoneAfter(ms: number, onDone?: () => void) {
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const id = setTimeout(() => done.current?.(), ms);
    return () => clearTimeout(id);
  }, [ms]);
}

function Caret() {
  return (
    <motion.span
      aria-hidden
      className="ml-px inline-block h-[1.05em] w-[2px] translate-y-[0.18em] rounded-full bg-brand"
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{ duration: 1, times: [0, 0.5, 0.55, 1], repeat: Infinity }}
    />
  );
}

/** Types `text` out with Interior's streaming hook, then calls `onDone`. */
export function StreamText({
  text,
  markdown = false,
  className,
  onDone,
}: {
  text: string;
  markdown?: boolean;
  className?: string;
  onDone?: () => void;
}) {
  const { visible, status } = useStreamingText({
    text,
    tokensPerSecond: TOKENS_PER_SECOND,
    onDone,
  });
  const done = status === "done";

  if (markdown) {
    return (
      <div className={className}>
        <MiniMarkdown text={done ? text : visible} />
      </div>
    );
  }
  return (
    <p className={className}>
      {done ? text : visible}
      {!done && <Caret />}
    </p>
  );
}

function RiseIn({
  children,
  delay = 0,
  onDone,
}: {
  children: React.ReactNode;
  delay?: number;
  onDone?: () => void;
}) {
  const reduced = useReducedMotion();
  useDoneAfter(reduced ? 0 : SETTLE_MS + delay * 1000, onDone);
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={reduced ? { duration: 0 } : { ...RISE, delay }}
    >
      {children}
    </motion.div>
  );
}

function RiseList({
  items,
  as = "ul",
  className,
  onDone,
}: {
  items: { key: string; node: React.ReactNode }[];
  as?: "ul" | "div";
  className?: string;
  onDone?: () => void;
}) {
  const reduced = useReducedMotion();
  useDoneAfter(
    reduced ? 0 : SETTLE_MS + (items.length - 1) * STAGGER_S * 1000,
    onDone,
  );
  const Item = as === "ul" ? motion.li : motion.div;
  const List = as;
  return (
    <List className={className}>
      {items.map(({ key, node }, i) => (
        <Item
          key={key}
          initial={reduced ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={
            reduced ? { duration: 0 } : { ...RISE, delay: i * STAGGER_S }
          }
        >
          {node}
        </Item>
      ))}
    </List>
  );
}

/**
 * Plays a built-in answer step by step: each step starts once the one
 * before it has finished. With reduced motion everything shows at once.
 */
export function Reveal({
  steps,
  className,
}: {
  steps: RevealStep[];
  className?: string;
}) {
  const [shown, setShown] = useState(1);
  const next = (i: number) => () => setShown((n) => Math.max(n, i + 2));

  return (
    <div className={cn("space-y-3", className)}>
      {steps.slice(0, shown).map((step, i) => {
        if ("text" in step) {
          return (
            <StreamText
              key={i}
              text={step.text}
              markdown={step.markdown}
              className={step.className}
              onDone={next(i)}
            />
          );
        }
        if ("block" in step) {
          return (
            <RiseIn key={i} onDone={next(i)}>
              {step.block}
            </RiseIn>
          );
        }
        return (
          <RiseList
            key={i}
            items={step.items}
            as={step.as}
            className={step.className}
            onDone={next(i)}
          />
        );
      })}
    </div>
  );
}
