import type { ComponentProps } from "react";

/**
 * The double-A monogram. Both A's lean at one angle (63.4°) with 8-unit legs;
 * the first A's right leg stops 2 units short of the second A's left leg.
 * The viewBox is cropped to the forms (y 2..30), so it sits on its baseline.
 */
export const AA_VIEWBOX = "0 2 50 28";
export const AA_PATHS = [
  "M0 30 14 2h6l4 8-4 8-3-6-9 18z",
  "M16 30 30 2h6l14 28h-8l-9-18-9 18z",
] as const;

export function AaMark(props: ComponentProps<"svg">) {
  return (
    <svg viewBox={AA_VIEWBOX} fill="currentColor" aria-hidden {...props}>
      {AA_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
