---
name: kronos-mining-design
description: Use this skill to generate well-branded interfaces and assets for Kronos Mining (industrial defense-tech aesthetic — dark navy, restrained orange accent, oversized uppercase headlines, technical mono labels), either for production or throwaway prototypes/mocks/decks. Contains essential design guidelines, colors, type, fonts, logos, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files (`tokens/`, `components/`, `ui_kits/`, `guidelines/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out (logos from `assets/logos/`, fonts from `fonts/`, the global classes in `tokens/base.css`) and create static HTML files for the user to view — link `styles.css` and use the signature classes (`.btn-kronos-primary`, `.btn-kronos-outline`, `.kronos-meta`, `.kronos-footer`, `.kronos-blueprint`). If working on production code, copy assets and read the rules here to become an expert in designing with this brand.

**Non-negotiables when designing for Kronos Mining:**
- 100% **Spanish (Chile)** in all user-facing copy.
- Palette "2 + 1": dark navy dominant (`#052650` / `#083A75`), orange accent `#FF5B00` in **< 5%** of the visible area only (CTAs, the last word of a headline, the `◆` tick). Never orange as a dominant background.
- Type is **binary**: Instrument Sans (headlines 800 uppercase / body 400 / buttons 700) + Geist Mono (technical labels, 10–11px, fixed px). Never a third family, never serif, never Geist Mono on an `<h1/2/3>`.
- Headlines: oversized, uppercase, 2–3 words, last word in accent.
- Technical labels are the signature: `◆ LABEL ─── coord` in Geist Mono. Footer: `KRONOS MINING · SANTIAGO, CHILE ● ISO 9001 / 14001 / 45001 ● EST. 2016`.
- No emoji, no decorative SVG icons, no illustrations. Only `◆ ● → ─` glyphs. Generous negative space. Small corner radii (industrial restraint). Borders over shadows on dark surfaces.
- Animation has purpose only (the 4 signature patterns); fade-up, no bounce. Always honor `prefers-reduced-motion`.

If the user invokes this skill without other guidance, ask them what they want to build or design, ask a few questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
