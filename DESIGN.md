# DESIGN.md

How kata-ui components and the docs site should look and feel. Apps built on the kit (hako, yoru) have their own `DESIGN.md` for app patterns; this file covers the kit itself. When something here disagrees with what is on screen, match the existing components and flag the difference.

## Principles

- **Calm and dense.** Few colours, little chrome. Blocks are separated by spacing and soft background steps, not by lines.
- **One accent per theme.** Every theme is a hue. All colours derive from `--hue`, `--tint` and `--accent-c`, so a component must look right in every preset (`src/theme.ts`) and in both light and dark.
- **Visible in every context.** A component must stay distinguishable from whatever it is placed on; see *Contrast*.
- **Fix it in the component.** If a component looks wrong in one scheme, fix the component, not the docs demo around it. Apps get the fix on the next release.

## Tokens

Tokens live in `src/styles.css` and are exposed as Tailwind colours (`bg-surface`, `text-muted-foreground`, …). Never use raw hex or Tailwind palette colours (`bg-zinc-800`) in components; the exceptions are under *Fixed colours*. Colours are `oklch`. Themes are `data-theme` on `<html>`, schemes are the `.light` / `.dark` classes.

### Surfaces, from back to front

| Token | Use |
|---|---|
| `background` | Page background |
| `inset` | Recessed areas: empty states, console output |
| `surface` | Cards, panels, list rows (`Card`) |
| `muted` | Hover fill on rows and menu items, active tab fill, skeleton base |
| `raised` / `popover` | Menus, popovers, dialogs, toasts |
| `field` / `field-hover` | Inputs, selects, secondary buttons, chips |

Inside overlays, `--field`, `--field-hover` and `--muted` are remapped to their `raised-*` versions (see `panel` in `overlay.tsx`), so the same classes work on any layer.

For a very soft fill inside a card use `bg-foreground/[0.04]`–`[0.05]` rather than another token.

### Text

| Token | Use |
|---|---|
| `foreground` | Titles, body, numbers |
| `muted-foreground` | Secondary text, descriptions |
| `subtle-foreground` | Tertiary text: dates, counts, placeholders |
| `accent` | Links, active states |

### Accent and status

- `accent` / `accent-foreground` for primary actions and selection; `accent-soft` for tinted backgrounds.
- `success`, `warning`, `danger`, `info`, each with a `-soft` variant. Text and icons on a soft background use the solid colour (`bg-warning-soft text-warning`).
- Controls placed on a status background take that status colour, not the theme tint: an `Alert` repaints buttons in its `action` slot with its own tone, because `secondary` (`bg-field`) picks up the theme hue and clashes.

## Contrast

Dark mode has very little lightness between layers: `background` 0.145, `inset` 0.175, `surface` 0.18, `field` 0.225, `raised` 0.235. Two neighbouring tokens can be almost the same colour, so check every component on the surfaces it is likely to sit on.

- **Check in both schemes and on both `background` and `surface`.** A block that is fine on the page can disappear inside a `Card` (for example `inset` on `surface` in dark mode).
- **Prefer a translucent step over a fixed token when the parent is unknown.** `bg-foreground/[0.04]` is always a little lighter than whatever is behind it, on any layer and theme. `EmptyState` uses it in dark mode for this reason.
- **Separate with a background step, not a border.** Rings and outlines around blocks are not wanted (see *Dividers and depth*); fix contrast by changing the fill.
- **Text keeps its contrast.** Body text on any surface uses `foreground` or `muted-foreground`; `subtle-foreground` only for tertiary details, never for text a user must read to act.
- **Hover must not lower contrast.** When a component overrides colours (`text-white` on a dark block), override the hover state too (`hover:text-white`); variant hovers like `ghost`'s `hover:text-foreground` will otherwise turn the text dark.
- **Status colours on soft backgrounds**: the solid colour on its own `-soft` fill, in both schemes.

## Fixed colours

Only these break the token rule:
- Text over images: `text-white`, `bg-black/…`.
- Code blocks on the docs site: `--code-bg` (near black in light mode, a theme-tinted `oklch(0.2 …)` in dark mode so it does not melt into the page) with the fixed syntax palette in `site/styles.css`.

## Typography

- `font-sans` is Inter Variable, `font-mono` is JetBrains Mono Variable (code, paths, keys, ports).

| Role | Classes |
|---|---|
| Card or block title | `text-[0.9375rem] font-semibold tracking-tight` |
| Body | `text-sm` |
| Meta and hints | `text-[0.8125rem] text-muted-foreground` |
| Captions, chips | `text-xs` |
| Micro labels | `text-[0.6875rem] font-medium` |

- Numbers: `tabular-nums`.

## Shape

| Element | Radius |
|---|---|
| Small controls (`sm` buttons, small badges) | `rounded-md` |
| Buttons, inputs, menu items | `rounded-lg` |
| Cards, alerts, empty states, code blocks | `rounded-xl` |
| Docs demo frames | `rounded-2xl` |
| Pills, `lg` buttons, badges | `rounded-full` |

## Dividers and depth

- Avoid `border-t` / `divide-y` lines and rings between blocks. Separate with spacing, a background step or a soft fill.
- Borders are fine for dashed placeholders and inputs that need an edge.
- Shadows only on overlays (the `panel` shadow).

## Components

Use what exists before writing something new; generic components for hako and yoru are added here, not in the apps. Every component gets a demo in `site/demos/` and an entry in `site/registry.ts`.

- `Button`: `accent`, `secondary` (default), `ghost`, `primary`, `outline`, `danger`, `link`; sizes `sm`, `md`, `lg`, `icon`, `icon-sm`. `loading` instead of hand-made spinners, `asChild` for links.
- `Badge` and `StatusDot`; `Alert` (`info`, `success`, `warning`, `danger`, optional `title` and `action`).
- `Card` with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`; `Collapsible`.
- `Input`, `Textarea`, `Label`, `Field`, `Select`, `Switch`, `Segmented`, `StepSlider`.
- `Popover`, `HoverCard`, `Dialog`, `Lightbox`, `DropdownMenu` (non-modal by default), `Tooltip`.
- `EmptyState`, `Skeleton`, `Progress`, `Spinner`, `Kbd`, `Code`, `Image`, `StarIcon`, `SaveBar`, `Toaster` / `toast`.

## Docs site

- Each demo is one card: the preview on top (`bg-surface`, content centred, at least `min-h-40`) joined to its code block below, rounded only on the outer corners.
- Components with their own `bg-surface` (cards) are previewed on `bg-background` so they stay visible.
- Demo content is neutral or server-themed (`survival-01`, players, memory); no personal job titles.
- Placeholder images are soft pastel multi-point gradients (`site/public/images`).

## Patterns

- **Icons**: Remix Icon. Status and alert icons use `Fill`; small actions in demos often use `Line`. Size comes from the parent (`[&_svg]:size-4`).
- **Icon-only buttons** get a `Tooltip` and an `aria-label`.
- **Motion**: 150–200 ms, `ease-out` or `cubic-bezier(0.16,1,0.3,1)` for moving indicators; `animate-pop` for overlays. Respect `prefers-reduced-motion`.

## Writing

- Sentence case, short, no exclamation marks, no decorative arrows.
