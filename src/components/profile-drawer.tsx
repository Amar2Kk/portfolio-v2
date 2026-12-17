"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DownloadIcon, MailIcon } from "lucide-react";
import { toast } from "@yusufceng1z/ding-react";
import { useCopyToClipboard } from "@/components/interior/copy-button";
import { Tooltip, TooltipGroup } from "@/components/interior/tooltip-group";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { links } from "@/content/site";
import { cn } from "@/lib/utils";

type Side = "left" | "top";

const iconButton =
  "grid size-9 place-items-center rounded-full bg-background ring-1 ring-foreground/10 transition-colors hover:bg-muted [&_svg]:size-4";

const FADE = { type: "spring", stiffness: 260, damping: 34, mass: 0.8 } as const;
const DRAW = { duration: 0.26, ease: [0.23, 1, 0.32, 1] } as const;
const INSTANT = { duration: 0 } as const;

/** Icon-only copy button on Interior's clipboard hook: the copy glyph fades
 * out and a check draws itself in. */
function CopyEmail({ side }: { side: Side }) {
  const { copy, status } = useCopyToClipboard({
    timeout: 1800,
    onCopy: (email) => toast.success("Email copied", { description: email }),
    onError: () =>
      toast.error("Couldn't copy", { description: `It's ${links.email}` }),
  });
  const reduced = useReducedMotion();
  const fade = reduced ? INSTANT : FADE;
  const label =
    status === "copied" ? "Copied!" : status === "error" ? "Couldn't copy" : "Copy email";

  return (
    <Tooltip label={label} side={side}>
      <motion.button
        type="button"
        onClick={() => void copy(links.email)}
        aria-label={`Copy email address ${links.email}`}
        whileTap={reduced ? undefined : { scale: 0.92 }}
        className={iconButton}
      >
        <span className="grid size-4" aria-hidden="true">
          <motion.svg
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="col-start-1 row-start-1"
            initial={false}
            animate={{
              opacity: status === "idle" ? 1 : 0,
              scale: status === "idle" ? 1 : 0.85,
            }}
            transition={fade}
          >
            <path d="M9.6 5.1V3.7A1.7 1.7 0 0 0 7.9 2H3.7A1.7 1.7 0 0 0 2 3.7v4.2a1.7 1.7 0 0 0 1.7 1.7h1.4" />
            <rect x="5.1" y="5.1" width="6.9" height="6.9" rx="1.7" />
          </motion.svg>
          <motion.svg
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="col-start-1 row-start-1 text-brand"
            initial={false}
            animate={{ opacity: status === "copied" ? 1 : 0 }}
            transition={fade}
          >
            <motion.path
              d="M2.9 7.4 5.6 10.1 11.1 4"
              initial={false}
              animate={{ pathLength: status === "copied" ? 1 : 0 }}
              transition={reduced ? INSTANT : DRAW}
            />
          </motion.svg>
          <motion.svg
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            className="col-start-1 row-start-1 text-destructive"
            initial={false}
            animate={{ opacity: status === "error" ? 1 : 0 }}
            transition={fade}
          >
            <path d="M3.6 3.6 10.4 10.4" />
            <path d="M10.4 3.6 3.6 10.4" />
          </motion.svg>
        </span>
      </motion.button>
    </Tooltip>
  );
}

/**
 * Quick actions in a tray tucked behind the card's left edge. A thin lip
 * shows at rest; hovering the card, focusing inside it, or tapping the lip
 * slides it out to the left. On narrow screens, where there is no room beside
 * the card, the same actions sit in a row under it. Tooltips are Interior's
 * TooltipGroup: once one is open, moving to the next icon glides it across.
 */
export function ProfileDrawer({
  cvUrl,
  children,
}: {
  cvUrl: string | null;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const actions = (side: Side) => (
    <>
      <Tooltip label="Email me" side={side}>
        <a
          href={`mailto:${links.email}`}
          aria-label="Email me"
          className={cn(
            iconButton,
            "bg-brand text-brand-foreground ring-0 hover:bg-brand/85",
          )}
        >
          <MailIcon />
        </a>
      </Tooltip>
      <CopyEmail side={side} />
      <Tooltip label="Download CV" side={side}>
        {cvUrl ? (
          <a
            href={cvUrl}
            download
            aria-label="Download résumé (PDF)"
            className={iconButton}
          >
            <DownloadIcon />
          </a>
        ) : (
          // No PDF at public/cv.pdf yet: say so instead of a broken download.
          <button
            type="button"
            aria-label="Download résumé (PDF)"
            onClick={() =>
              toast.info("CV coming soon", {
                description: "Email me in the meantime and I'll send it over.",
              })
            }
            className={iconButton}
          >
            <DownloadIcon />
          </button>
        )}
      </Tooltip>
    </>
  );

  const themeToggle = (side: Side) => (
    <ThemeToggle tooltipSide={side} />
  );

  const opened =
    "group-hover/profile:-translate-x-16 group-focus-within/profile:-translate-x-16 group-data-[open=true]/profile:-translate-x-16";
  const shown =
    "group-hover/profile:opacity-100 group-focus-within/profile:opacity-100 group-data-[open=true]/profile:opacity-100";

  return (
    <div
      data-open={open}
      onMouseLeave={() => setOpen(false)}
      className="group/profile relative"
    >
      {/* Side tray (desktop): sits behind the card, slides out to the left.
          The handle has its own lane on the outer edge, clear of the icons. */}
      <div
        className={cn(
          "absolute inset-y-0 left-0 z-0 flex w-16 -translate-x-4 rounded-l-[24px] bg-foreground/6 ring-1 ring-black/5 transition-transform duration-300 ease-out max-lg:hidden motion-reduce:transition-none dark:bg-white/6 dark:ring-white/8",
          opened,
        )}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls="profile-actions"
          aria-label={open ? "Hide quick actions" : "Show quick actions"}
          onClick={() => setOpen((o) => !o)}
          className="flex w-4 shrink-0 items-center justify-center rounded-l-[24px] focus-visible:outline-none"
        >
          <span className="h-8 w-1 rounded-full bg-foreground/20 transition-colors group-hover/profile:bg-foreground/35" />
        </button>
        <TooltipGroup
          openDelay={150}
          className={cn(
            "flex flex-1 flex-col items-center gap-2 py-2.5 pr-1 opacity-0 transition-opacity duration-300",
            shown,
          )}
        >
          <div id="profile-actions" className="contents">
            {actions("left")}
            <div className="mt-auto">{themeToggle("left")}</div>
          </div>
        </TooltipGroup>
      </div>

      <div className="relative z-10">{children}</div>

      {/* Narrow screens: a plain row under the card. */}
      <TooltipGroup className="mt-3 flex items-center gap-2 lg:hidden">
        {actions("top")}
        <div className="ml-auto">{themeToggle("top")}</div>
      </TooltipGroup>
    </div>
  );
}
