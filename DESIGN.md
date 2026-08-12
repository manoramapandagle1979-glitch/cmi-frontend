# Design System

## Direction

A confident, data-forward system built on deep navy, a cyan–purple accent gradient, and generous white sections. Structure comes from **full-bleed horizontal bands** — each section paints its own background edge to edge and centres its content in a 1240px `.shell`. Built for research reports, dashboards, and marketing pages alike.

The visual language follows the client-approved reference (dataintelo.com): dark navy hero with radial glow, gradient display headings, and gradient-filled primary buttons.

## Color

Structural: primary `#0077b6` (links, solid actions) · primary pressed `#005f92` · primary raised `#1e4875` · navy `#004691` · navy deep `#002143` (footer, hero base) · ink `#191f33` (body text, headings).

Accent pair — the gradient endpoints: cyan `#00b4db` · cyan bright `#00d5ff` · cyan soft `#99e1ef` (eyebrows on dark) · purple `#8a2be2` · purple light `#c9a2ff` · gold `#f1c40f` (ratings only).

Neutrals: surface `#f8f8f8` (page ground) · sky `#e8f4fa` (alternating band) · line `#e4e8ef` · muted `#636a80` (body) / `#767e94` (meta) · on-primary `#cfe4f5` / on-primary muted `#9dbfdd` (text on dark) · footer line `#1b4a7a`, muted `#b9d2e6`, dim `#7fa3c2` · mint `#7cffb2` (live status).

## Gradients

Five utilities in `globals.css`. Endpoints are literals there because Tailwind cannot interpolate a token into a gradient stop.

- `.grad-cta` — `#00b4db → #8a2be2`. Primary buttons only.
- `.grad-text` / `.grad-text-dark` — display headings. `#00b4db → #8a2be2` on light, `#c9a2ff → #00d5ff` on dark.
- `.grad-border` / `.grad-border-dark` — outline buttons: solid fill plus gradient stroke via double `background-image` and `background-clip: padding-box, border-box`.
- `.grad-hero` — navy base with two radial glows. Hero and dark bands.
- `.grad-footer` — `#004691 → #002143`.

**Gradient text is for display headings only.** Every gradient-text rule sets a solid `color` first so the text survives without `background-clip: text`. Body copy, links, labels, and any text that must meet WCAG AA stay solid.

## Typography

Poppins throughout (weights 400–800), for both display and body. Display headings use 700–800 with tight tracking; body text is 14px to 16px.

## Shape and Spacing

Radius scale: 24px panels, 18px cards, 14px inner tiles, full/999px for buttons, chips, and nav. Sections use `py-16 sm:py-20`; cards pad 24–28px.

## Layout: full-bleed bands

The root layout applies no width constraint. Each home/marketing section owns a full-width background (`bg-white`, `bg-sky`, `.grad-hero`) and centres content in `.shell` (max 1240px). Bands alternate white and sky; navy is reserved for hero, dark feature bands, and the footer.

Inner pages (reports, blog, search, static, contact) keep the older **panels-on-a-desk** treatment: `.page-shell` gives them the 1240px column and rounded white panels read against the `#f8f8f8` body ground.

The site header is `position: fixed` so it can overlay the dark hero transparently and switch to solid white on scroll. Content clears it with top padding (`.page-shell` uses `pt-24`), not by reserving flow space.

## Components

Primary actions are full pill buttons using `.grad-cta`. Secondary actions use `.grad-border` (light) or `.grad-border-dark` (on navy). Numbers lead: market sizes, CAGR, and KPIs are set in Poppins 700–800. Category/tab groups are pill segmented controls. Report cards remain the primary content unit. Data surfaces sit on white inside a sky band — never directly on the body grey.

## Motion

~150–220ms ease-out transitions for hover/state feedback. The client marquee and stat count-ups both check `prefers-reduced-motion` and degrade to a static, scrollable, final-value state.

## Known asset gaps

`public/cmi-logo.png` is an 8-bit palette PNG with **no alpha channel**, so it carries an opaque white background and cannot be knocked out for the dark header — it currently sits on a white chip there. A transparent or reversed logo would remove that workaround. The logo's orange accent also sits outside this palette.
