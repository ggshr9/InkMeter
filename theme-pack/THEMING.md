# InkMeter Light Theme Pack (v0.1)

**What’s inside**
- `tokens.light.json` and `tokens.dark-soft.json` (design tokens)
- `styles/theme.css` (CSS variables for both themes)
- `tailwind.extend.js` (merge into your Tailwind config)
- Samples: `ScoreCard.tsx`, `IssueCard.tsx`, `TopNav.tsx`, `ThemeSwitch.tsx`

**How to integrate**
1. Import `styles/theme.css` at app root.
2. Merge `tailwind.extend.js` into your Tailwind config.
3. Default to `<html data-theme="light">`; keep dark available.
4. Replace hard-coded colors with semantic tokens (bg/fg/border/brand).

**Design notes**
- White/elevated cards with subtle borders (not heavy drop shadows).
- Use a brand gradient (violet → cyan) for hero/CTA sparingly.
- Radii 12–20px; spacing 12–24px; readable muted text (#667085).
- Charts should use `--chart-line*` with light grid lines.

**Rollout**
- Commit 1: tokens + css + TopNav
- Commit 2: ScoreCard & IssueCard
- Commit 3: Curves panel colors + theme switch
