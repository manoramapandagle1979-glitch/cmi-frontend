# Design System

## Direction

A confident, data-forward system built on one vivid blue, one soft sky, and generous white panels floating on a cool grey desk. Panels carry the structure — content sits in rounded cards rather than full-bleed sections with rule lines. Built for research reports, dashboards, and marketing pages alike.

## Color

Primary `#1541e3` (buttons, links, KPI numbers) · primary pressed `#0e2fa8` (hover/active) · primary raised `#2c55eb` (cards inside primary panels) · ink `#0a1633` (headings, footer) · sky `#bfdcf7` (data surfaces, illustration) · sky deep `#6e97f2` · on-primary text `#c9d8ff` · on-primary muted `#a9c0ff` · surface `#f4f7fe` with line `#e3e9f7` (chips, inner cards) · surface soft `#f9fbff` · muted `#5c6b8a` (body) / `#8a97b2` (meta) · desk background `#edf1f9` · footer `#0a1633` with line `#1e2c50`, muted `#93a2c4`, dim `#6e7ea3` · mint `#7cffb2` (live/status accents).

## Typography

Outfit for display headings and numbers (weights 600–700). Plus Jakarta Sans for body copy and UI labels (weights 400–600). Body text is 14px to 16px.

## Shape and Spacing

Radius scale: 24px page panels, 18px cards and header, 14px inner tiles, full/999px for buttons, chips, and nav. Spacing scale: 4 · 8 · 12 · 18 · 26 · 44 — panels use ~44px padding, cards ~26px, tiles 16–18px, and 20px between stacked panels.

## Layout: panels on a desk

Every page is a single column of rounded 24px panels on the `#edf1f9` desk background, capped at 1240px wide, with 20px gaps between panels — header and footer are panels in the same stack. Panels alternate primary-blue and white; no more than two blue panels in a row, and ink is reserved for the footer. This applies site-wide, including long-form report and article pages, not just marketing pages.

## Components

Primary actions are full pill buttons on primary blue with white text. Secondary actions are white pills with a hairline border. Numbers lead: market sizes, CAGR, and KPIs are set in Outfit 700 and get the primary blue. Category/tab groups are pill segmented controls on a surface background. Report cards are the primary content unit — bordered rounded-card tiles with a category/code row, title, badge row (CAGR, forecast window, region), and a footer row with price/date and a text link. Listings that aren't card grids (search results, blog rows) use a ruled row-card pattern instead. Data surfaces (charts, stat grids) sit on white inside a sky or surface panel — never directly on the desk grey.

## Motion

Use ~150–220ms ease-out transitions for hover/state feedback (color, background, translate). Respect `prefers-reduced-motion`.
