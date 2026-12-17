"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Tooltip } from "@/components/interior/tooltip-group";
import { cn } from "@/lib/utils";

const SPIN = { type: "spring", stiffness: 420, damping: 26, mass: 0.6 } as const;

const subscribeNoop = () => () => {};

/**
 * One button that flips light and dark. The new theme spreads out in a
 * circle from the button (View Transitions API; instant where unsupported
 * or with reduced motion) and the icon spins across. Built on next-themes,
 * which owns the `.dark` class.
 */
export function ThemeToggle({
  tooltipSide = "top",
  className,
}: {
  tooltipSide?: "top" | "bottom" | "left" | "right";
  className?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const reduced = useReducedMotion();
  // The resolved theme is only known on the client; don't guess on the server.
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const dark = mounted && resolvedTheme === "dark";
  const next = dark ? "light" : "dark";

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const apply = () => {
      // Flip the class ourselves so the transition snapshot is already final.
      root.classList.toggle("dark", next === "dark");
      flushSync(() => setTheme(next));
    };

    if (reduced || !document.startViewTransition) {
      apply();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );

    document.startViewTransition(apply).ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  }

  const Icon = dark ? MoonIcon : SunIcon;

  return (
    <Tooltip
      label={mounted ? `Switch to ${next} mode` : "Switch theme"}
      side={tooltipSide}
    >
      <button
        type="button"
        onClick={toggle}
        aria-label={mounted ? `Switch to ${next} mode` : "Switch theme"}
        className={cn(
          "grid size-9 place-items-center overflow-hidden rounded-full bg-background ring-1 ring-foreground/10 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 [&_svg]:size-4",
          className,
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={dark ? "moon" : "sun"}
            className="col-start-1 row-start-1 grid place-items-center"
            initial={reduced ? false : { rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0 } }
                : { rotate: 90, scale: 0.4, opacity: 0 }
            }
            transition={reduced ? { duration: 0 } : SPIN}
          >
            <Icon />
          </motion.span>
        </AnimatePresence>
      </button>
    </Tooltip>
  );
}
