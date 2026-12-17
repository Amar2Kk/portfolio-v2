# Design system

Notes on how the portfolio looks, moves and reads, so new work fits what's
there. Values here come from the code; when they change, update this file.

## Direction

A personal, bento.me-style home page with an Apple WWDC-bento feel: soft,
tinted rounded tiles, big confident numbers, plain friendly copy. Personal over
corporate (games, hobbies, live "now" data), but every claim factual.

References: aaabadcode.com (chat with quick buttons), portrait.so (feel),
old bento.me profiles (layout), Apple's WWDC 2025 bento graphics (tiles and
numbers).

## Layout

- **Desktop (lg and up):** a sticky left column beside a 4-column bento grid.
  `main` is `max-w-[1440px]`, columns `minmax(320px,380px) 1fr`, gap `3.5rem`,
  side padding `5rem` (room for the profile tray that slides out to the left).
- **Left column:** profile card on top, chat card filling the rest of the
  viewport height (`h-dvh`, sticky). The chat card gives up height when the
  profile card grows.
- **Grid:** 2 columns on mobile, 4 from `md`; rows `minmax(10.5rem, auto)`,
  `dense` flow so tiles pack; gap `1rem` → `1.25rem`. Order the tiles so the
  dense grid leaves no holes.
- **Mobile:** one column; profile card, its quick actions as a row under it,
  then a fixed-height (30rem) chat card, then the grid.

## Brand mark

The double-A monogram (`src/components/brand/aa-mark.tsx`): two solid,
crossbar-less A's that lean at one angle (63.4°) with 8-unit legs on a 28-unit
height; the first A's right leg stops 2 units short of the second A's left leg.
`AaMark` draws it in `currentColor` on a viewBox cropped to the forms
(`0 2 50 28`), so it sits on its baseline.

- **On the page:** at the end of the profile card's name row, 28px wide, in
  `text-foreground`. It's flat and one colour, like the tiles: no gradients or
  effects on the mark itself.
- **Favicon:** `src/app/icon.svg`, the mark in off-white on a dark rounded
  tile, so it reads on light and dark browser chrome.

## Colour

Tokens live in `src/app/globals.css` (`:root` and `.dark`), in OKLCH. The base
is shadcn's neutral palette plus three of our own:

| Token | Light | Dark | Use |
|---|---|---|---|
| `--page` | `oklch(0.975 0.003 150)` | `oklch(0.13 0.004 150)` | Page background, a hair of green |
| `--brand` | `oklch(0.72 0.19 150)` | `oklch(0.78 0.19 150)` | The one accent: green |
| `--brand-foreground` | `oklch(0.2 0.05 150)` | `oklch(0.18 0.05 150)` | Text on brand fills |

Use them as Tailwind colours: `bg-page`, `bg-brand`, `text-brand`,
`ring-brand`, `bg-brand/12` and so on.

- **Green is the only accent.** Primary buttons (Email me, Send), focus rings,
  live dots, the availability badge, carets, links' underline, the chat card's
  tint. Don't introduce a second accent; vendored components get recoloured
  from their default violet/blue to brand.
- **Tile tints** (`.tint-*` classes): `white`, `green`, `blue`, `violet`,
  `pink`, `orange`, `yellow`, `sky`. Each sets `--tile` (background) and
  `--tile-ink` (labels and icons), with dark variants. Pastel in light mode,
  deep and muted in dark. Spread tints across the grid; don't put two of the
  same colour side by side.
- **Dark mode** is a `.dark` class from next-themes, toggled by the user.
  Black shadows vanish on dark surfaces, so dark mode swaps them for a faint
  brand glow where depth matters (the profile photo).

## Typography

- **Inter** (`--font-sans`, `--font-heading`) for everything, Geist Mono for
  code. Apple-like neutral sans: tight tracking on headings
  (`tracking-tight`), regular weight for body.
- **Scale in use:** name `28px` bold; tile titles `text-lg`–`text-3xl`
  semibold; big numbers `text-xl`–`text-5xl` bold with `tabular-nums`; body
  `text-sm`; labels `text-xs` medium in `--tile-ink`; fine print `11px`.
- **Numbers carry the story.** Stats are bold and large with a small muted
  label under them (profile stats, Steam Replay, Lighthouse).
- Use `text-pretty` on short paragraphs; muted text is `text-muted-foreground`.

## Shape and depth

- **Radii:** the theme scales Tailwind's radius steps from shadcn's
  `--radius` (0.625rem), so tiles `rounded-3xl` are 22px and inner panels
  `rounded-2xl` 18px. Profile and chat cards `rounded-[28px]`, profile photo
  `rounded-[22px]`. Buttons, chips, badges and inputs are fully rounded
  (`rounded-full`).
- **Borders:** a hairline ring rather than a border: `ring-1 ring-black/5`,
  `dark:ring-white/8`.
- **Shadows:** soft and low. Tile rest
  `0 1px 2px rgb(0 0 0/.04), 0 8px 24px -12px rgb(0 0 0/.08)`; linked tiles
  lift `-0.5` (2px) and deepen on hover.

## Components

| Layer | Where | Use it for |
|---|---|---|
| Tiles | `src/components/bento/tile.tsx` | `Tile` (`size`: sm, wide, tall, lg, full; `tint`; optional `href`), `TileLabel`, `BentoGrid` |
| shadcn/ui on Base UI | `src/components/ui/` | Base primitives (Button, Sheet, Tooltip, …). Add with `pnpm dlx shadcn@latest add <name>` |
| Interior (interior.dev) | `src/components/interior/` | Micro-interactions first: tooltip group, copy button hook, streaming text hook |
| Kokonut UI, free AI set | `src/components/kokonutui/` | Chat UI: `ai-suggestions` (chips + composer), `ai-text-loading`. Never the paid Pro |
| Ding | `@yusufceng1z/ding-react` | Toasts: top-centre, themed, soft synthesized chime |
| Icons | `lucide-react` | 16px in buttons (`[&_svg]:size-4`), 14px in labels; brand marks in `brand-marks.tsx` |

Vendored components (Interior, Kokonut) are source we own. Keep them close to
upstream so updates diff cleanly, and mark every local edit with a
`Local edit:` comment. ESLint's React Compiler rules are relaxed for those two
folders only.

### Patterns

- **Profile card:** photo, name, role, tagline, three stats, availability
  badge. Quick actions live in a tray tucked behind the card's left edge (a
  thin lip at rest, slides out on hover, focus or tap): Email me, Copy email,
  Download CV, then the theme toggle at the bottom. Icon buttons are 36px
  circles with tooltips.
- **Theme toggle:** one button; the icon shows the current mode and spins
  across; the new theme spreads out in a circle from the button (View
  Transitions API).
- **Chat card:** green-tinted card. A heading that cycles prompts while empty,
  the "AI · from my portfolio" label (shortens to "AI" in narrow cards),
  the thread, suggestion chips, and a composer with a typed placeholder.
- **Chat bubbles:** user right-aligned, `bg-foreground` with
  `rounded-br-md`; assistant left, `bg-background` with `rounded-bl-md` and a
  hairline ring.
- **Live tiles** fail soft: with a missing key or a failed fetch they fall back
  to static content, never an error state.

## Motion

Motion is quiet and quick: small distances (6–10px), blur-to-sharp entrances,
springs over linear easing. Everything respects `prefers-reduced-motion`, which
shows the end state with no movement.

- **Libraries:** Motion (`motion/react`) for component animation; GSAP
  (`@/lib/gsap`) for the hero entrance and count-ups; Lenis smooth scroll on
  GSAP's ticker. Tile entrance is a CSS scroll-driven animation
  (`animation-timeline: view()`), not JS, so streamed tiles hydrate cleanly.
- **Shared curve:** ease-out `cubic-bezier(0.23, 1, 0.32, 1)`; springs around
  stiffness 400–520, damping 30–40.
- **Text that arrives** types or rolls in: built-in chat answers stream word by
  word (about 120 characters a second) with a green caret, then their cards
  rise in one by one; the heading rolls letters in; the placeholder types and
  erases; the "Thinking…" loader waves.
- **Feedback:** copy draws a check; toasts chime; buttons press with a slight
  scale; linked tiles lift on hover.
- **First-load intro** (`src/components/motion/intro.tsx`): on a visitor's
  first visit only (remembered in `localStorage`), the mark draws as a
  hairline outline, fills, catches one green glint, then flies into its place
  in the profile card while the page fades in and the hero entrance and
  count-ups start. About 3.5s; any click, scroll, touch or key skips it. An
  inline script in `<head>` decides before first paint, so returning visitors
  never see a flash, and reduced motion skips it entirely.
- **Ambient motion** pauses when it isn't seen (hidden tab) and never runs
  more than one loop in the same spot.

## Voice

- First person, plain and friendly: "I build fast e-commerce storefronts…".
  The chat AI speaks as Ammar in the first person and says it's an AI when
  asked.
- Facts only, with real numbers (Lighthouse 33 → 59, 1,503 contributions).
  No invented metrics, opinions or experiences.
- Ammar's title is **Full Stack Engineer**; at Sehatech he's the only engineer.
  Never "tech lead", "team lead" or "manager".
- Short labels in sentence case ("Projects shipped", "Switch to dark mode").

## Accessibility

- Visible focus on everything interactive: brand ring (`ring-2 ring-brand`).
- Icon-only buttons carry an `aria-label` and a tooltip.
- Animated text keeps a stable accessible name (the chat heading always reads
  "Ask me anything"; animated letters are `aria-hidden`).
- Toast messages are announced by Ding; don't add a second live region for the
  same event.
- Touch has no hover: anything revealed on hover (the tray, chip previews) also
  opens on tap or focus, or isn't needed on touch.
