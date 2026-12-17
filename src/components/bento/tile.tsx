import Link from "next/link";
import { cn } from "@/lib/utils";

export type TileSize = "sm" | "wide" | "tall" | "lg" | "full";
export type TileTint =
  | "white"
  | "green"
  | "blue"
  | "violet"
  | "pink"
  | "orange"
  | "yellow"
  | "sky";

// Grid is 4 columns on desktop, 2 on mobile; rows are square-ish.
const sizes: Record<TileSize, string> = {
  sm: "col-span-1 row-span-1",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  lg: "col-span-2 row-span-2",
  full: "col-span-2 row-span-1 md:col-span-4",
};

type TileProps = {
  size?: TileSize;
  tint?: TileTint;
  href?: string;
  label?: string;
  className?: string;
  children: React.ReactNode;
};

export function Tile({
  size = "sm",
  tint = "white",
  href,
  label,
  className,
  children,
}: TileProps) {
  const classes = cn(
    `tint-${tint}`,
    sizes[size],
    "group relative flex min-w-0 flex-col overflow-hidden rounded-3xl bg-(--tile) p-5",
    "ring-1 ring-black/5 dark:ring-white/8",
    "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.08)]",
    "transition-[transform,box-shadow] duration-300 ease-out",
    href &&
      "hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgb(0_0_0/0.05),0_16px_32px_-12px_rgb(0_0_0/0.15)] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none",
    className,
  );

  if (!href) {
    return (
      <section data-tile aria-label={label} className={classes}>
        {children}
      </section>
    );
  }

  const external = /^https?:|^mailto:/.test(href);
  return external ? (
    <a
      data-tile
      href={href}
      aria-label={label}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noreferrer"
      className={classes}
    >
      {children}
    </a>
  ) : (
    <Link data-tile href={href} aria-label={label} className={classes}>
      {children}
    </Link>
  );
}

/** Small uppercase label used at the top of most tiles. */
export function TileLabel({
  icon,
  children,
  className,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-1.5 text-xs font-medium text-(--tile-ink) [&_svg]:size-3.5",
        className,
      )}
    >
      {icon}
      {children}
    </p>
  );
}

export function BentoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid auto-rows-[minmax(10.5rem,auto)] grid-cols-2 gap-4 [grid-auto-flow:dense] md:grid-cols-4 md:gap-5">
      {children}
    </div>
  );
}
