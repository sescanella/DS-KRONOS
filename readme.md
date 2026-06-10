# Kronos Mining — Design System

> Sistema de diseño de **Kronos Mining**: lenguaje visual *industrial defense-tech* con restraint cromático. Esta carpeta es la fuente única de verdad para construir interfaces y assets de marca — web, decks, mocks y prototipos. Todo el copy visible al usuario final es **español de Chile**.

Kronos Mining es una empresa chilena de ingeniería industrial especializada en **fabricación de piping y spools certificados ASME** y en **protección con revestimientos anticorrosivos** para la industria minera y otros sectores exigentes. Desde 2016: **+30.000 spools fabricados**, **+70.000 m² revestidos**, **+610 proyectos**. Opera bajo **ISO 9001 / 14001 / 45001** y representa en Chile a **ACE Coatings** (España, poliurea) y **PM Piping** (Alemania, CLAD bimetálica).

La estética objetivo es **industrial-tech serio**, calcada del nicho *defense-tech* (Anduril, Saronic, Mach Industries): fondo azul oscuro dominante, un único acento naranjo usado con extrema economía (`< 5%` del área), tipografía oversized uppercase, y labels técnicas en monoespaciada como elemento de diseño. **No** SaaS colorido, **no** startup playful, **no** ilustraciones decorativas.

---

## Fuentes (de dónde sale este sistema)

Este DS se reconstruyó a partir del repositorio canónico de Kronos. Si tienes acceso, explóralos para profundizar:

- **GitHub — `sescanella/kronos-design-system`** → https://github.com/sescanella/kronos-design-system
  Fuente de verdad original: `DESIGN.md` (router), `design/tokens.md`, `design/typography.md`, `design/components.md`, `design/animations.md`, `design/references.md`, tokens CSS y las fuentes variables. El componente canónico de referencia es `src/components/CTASection.astro` (no incluido aquí, vive en el repo del sitio).
- **GitHub — `sescanella/DS-KRONOS`** → https://github.com/sescanella/DS-KRONOS *(repo vacío / inaccesible al momento de construir — se usó `kronos-design-system`).*
- **Sitio en producción:** kronosmining.tech (stack Astro + Tailwind v4 `@theme` + GSAP + Paper Shaders).
- **Logos provistos por el usuario:** `assets/logos/km-logo-naranjo.png`, `assets/logos/km-logo-gris.png`.

> El sistema original consume tokens vía Tailwind v4 `@theme`. Aquí se portaron a **CSS custom properties bajo `:root`** (`tokens/*.css`) para que cualquier consumidor los lea sin Tailwind.

---

## Cómo se usa

Enlaza **un solo archivo**, `styles.css` (lista de `@import`: fonts → colors → typography → spacing → base). Trae los tokens, las fuentes self-hosted y las clases firmadas globales.

```html
<link rel="stylesheet" href="ruta/a/styles.css" />
```

Luego usa los tokens (`var(--color-accent)`, `var(--font-sans)`…), las clases firmadas (`.btn-kronos-primary`, `.kronos-meta`, `.kronos-footer`, `.kronos-blueprint`), o los componentes React del bundle (`window.KronosMiningDesignSystem_*`).

---

## CONTENT FUNDAMENTALS — cómo se escribe

**Idioma.** 100% **español de Chile**, siempre. Keywords técnicas en código pueden ir en inglés (`ASME B31.3`, `CLAD`), pero todo el copy de cara al usuario es español.

**Voz y persona.** Primera persona plural corporativa: *"Diseñamos, fabricamos e instalamos…"*, *"Representamos en Chile a…"*. Habla **nosotros** (la empresa) y se dirige al cliente como **tú** en CTAs (*"Hablemos de tu faena"*, *"Agendar visita"*). Tono: técnico, sobrio, confiado — **nunca** hiperbólico ni "salesy".

**Casing.**
- **Headlines hero/CTA:** SIEMPRE `UPPERCASE`. La última palabra suele ir en naranjo (`resiste.`, `estándar.`, `operan.`, `faena.`).
- **Labels técnicas, botones, badges:** `UPPERCASE`.
- **Sub / lead, body, títulos de card, navegación:** sentence case (legibilidad).

**Headlines.** Cortos, 2–3 palabras con carga conceptual, terminados en punto. La palabra-acento cierra la idea: *"Ingeniería que **resiste.**"*, *"Dos líneas, un mismo **estándar.**"*, *"Obras que **operan.**"*.

**Labels técnicas (firma del sistema).** Metadata estilo panel de instrumentación: `◆ PORTADA ─── -33.45°S / -70.66°W`, `SISTEMA 05 — CONTACTO`, `PROYECTO N.º 047`, `SERVICIO 01`. El texto es libre y contextual — no hay catálogo fijo. Coordenadas reales de Santiago: `-33.45°S / -70.66°W`.

**Footer técnico.** Cierra páginas con firma + certificaciones: `KRONOS MINING · SANTIAGO, CHILE ● ISO 9001 / 14001 / 45001 ● EST. 2016`. Máximo una vez por página.

**Datos de credibilidad.** Métricas concretas, formato chileno con punto de miles: `+30.000 spools`, `+70.000 m²`, `+610 proyectos`, `316 días sin accidentes`, `EST. 2016`. Úsalos con moderación — no saturar.

**Emoji.** ❌ Nunca emoji decorativo. Los únicos glifos permitidos son los técnicos: `◆` (tick naranjo), `●` (dot separador), `→` (flecha de CTA).

**Anti-patterns de copy.** Nada de lenguaje militarista (la referencia es defense-tech *visual*, no de contenido): nada de "mission readiness", "warfighter", drones, armamento. Kronos es **minería civil industrial chilena**.

---

## VISUAL FOUNDATIONS

**Paleta "2 + 1".** Un azul oscuro dominante + texto claro + un acento saturado en `< 5%` del área. Cualquier matiz extra se logra con **opacidades del blanco**, nunca con colores nuevos.
- Azul: `--color-primary-dark #052650` (fondo), `--color-primary #083A75`, `--color-primary-light #0A4C95` (highlights/gradiente).
- Acento: `--color-accent #FF5B00` (CTAs, palabra-acento, tic ◆), `--color-accent-dark #E64A19` (hover), `--color-accent-light #FF7A33` (glow).
- Claro: `--color-paper #F8F9FA` + escala neutral 50–900 (solo para secciones de lectura sobre fondo claro).
- **Regla inviolable:** el naranjo nunca es fondo dominante. Audita que siga `< 5%`.

**Tipografía (binaria).** Jamás una tercera familia, jamás serif.
- **Instrument Sans** (variable 100–900) → headlines `800`, sub/body `400`, botones `700`. Headlines: `clamp(3rem→8rem)`, `line-height 0.95`, `letter-spacing -0.02em`, uppercase.
- **Geist Mono** (variable) → labels técnicas `11px/600/0.3em`, footer `10px/600/0.25em`, metadata `400`. **Fija en px** (no escala con viewport). Nunca Geist Mono en un `<h1/2/3>`.
- Contraste de escala extremo (~13:1 entre headline y label) = la firma.

**Fondos.** Azul oscuro sólido o **mesh/radial gradient** sutil (`radial-gradient` navy → primary-light con un *glow* naranjo tenue en una esquina). En producción es un **shader WebGL** (Paper Shaders, 4 colores de la paleta) que respira lento; desactivado en mobile y `prefers-reduced-motion` con fallback sólido `#052650`. Sobre el fondo va un **grid blueprint** decorativo (`.kronos-blueprint`, líneas a 64px con máscara radial). Nada de fotografía recortada sobre blanco — imágenes industriales reales sobre gradientes oscuros, alto contraste, frío.

**Espacio negativo.** Generoso. Densidad deliberadamente baja — pocos elementos, bien posicionados, como declaración de confianza.

**Bordes, cards y sombras.**
- Sobre **oscuro**: cards = superficie translúcida (`rgba(255,255,255,0.02)`) + **borde fino** (`rgba(255,255,255,0.08)`), hover sube el borde a accent. **Sin** `box-shadow` tradicional ni `rounded-xl`. La profundidad se da con bordes y el glow naranjo.
- Sobre **claro**: card blanca + borde `neutral-200` + `--shadow-card` discreto.
- **Radios pequeños** (industrial restraint): `2px` inputs/chips, `4px` botones/cards, `8px` contenedores grandes (uso escaso). Casi cuadrado.

**Animación — 4 patrones firmados (cada animación comunica algo, nunca decorativa).**
1. **Shader mesh gradient WebGL** en fondos hero/CTA (lazy-load, off en mobile/reduced-motion).
2. **GSAP SplitText + ScrollTrigger** — reveal de headlines línea por línea (`yPercent + blur + opacity`, stagger `0.14s`, `power3.out`, `once`).
3. **Botón primario** — shimmer sweep diagonal en hover + `glow-pulse` respirando en reposo (`3.5s`).
4. **Botón outline** — liquid fill con `clip-path: ellipse(...)` que sube en hover e invierte el texto a azul.
- **Easing:** `--ease-out cubic-bezier(.22,1,.36,1)` (reveals), `--ease-liquid cubic-bezier(.25,.46,.45,.94)` (fill). Fade-up suave, **sin rebote ni overshoot**.

**Hover / press.** Botón primario: sube `-2px` (translateY) + flecha `→` se desliza `4px`. Outline: se llena de blanco. Links de nav: opacidad `0.6 → 1` + underline accent `1px`. Botones outline y badges suben su borde a accent. Press = `:active` hereda hover en móvil.

**Header.** Sticky, transparente al cargar → fondo `rgba(5,38,80,0.85)` + `backdrop-filter: blur` + borde inferior al hacer scroll. Logo y contenido comparten un solo *gutter* vertical (`--site-gutter`: `1.5rem` mobile / `3rem` desktop) — una sola línea de alineación.

**Transparencia y blur.** Solo donde tiene función: header al scrollear, cards translúcidas sobre fondo oscuro, overlays de legibilidad sobre imágenes. No como decoración.

**Focus.** `focus-visible` outline `2px` (blanco sobre oscuro / accent sobre claro), offset `3px`. Contraste texto ≥ 4.5:1 siempre.

---

## ICONOGRAPHY

El sistema es **deliberadamente anti-icono**. No hay librería de iconos, no hay icon font, no hay sets de SVG decorativos. La iconografía se reduce a tres glifos tipográficos técnicos y a flechas:

- **`◆`** — tick naranjo (`--color-accent`, `10px`) que abre cada label técnica.
- **`●`** — dot separador en footers técnicos (`rgba(255,120,0,0.6)`, `6px`).
- **`→`** — flecha de CTA. **Animada**, no decorativa: se traslada `translateX(4px)` en hover. Nunca un ícono SVG en su lugar.
- **`─── / |`** — dividers de `1px` (línea de 60px en labels, divider vertical de `2rem` entre stats).

**Reglas.**
- ❌ Cero iconos SVG decorativos, cero ilustraciones, cero emoji (`🚀 ✨ 💡` prohibidos).
- ✅ Los únicos glifos válidos son los técnicos de arriba (`◆ ● → ─`).
- Si en el futuro se requiere un set de iconos (p. ej. para un dashboard interno), usar **un único set de trazo fino y geométrico** (estilo Lucide / Phosphor thin) en color blanco/opacidades — y documentarlo aquí antes de usarlo. **No** mezclar estilos.
- **Excepción documentada:** el color de marca de WhatsApp `#25D366` está permitido en el botón flotante de contacto (logo de terceros).

**Logos.** PNG con transparencia, lockup horizontal isotipo + "KRONOS MINING":
- `assets/logos/km-logo-naranjo.png` — naranjo, para fondos oscuros (uso por defecto).
- `assets/logos/km-logo-gris.png` — gris/grafito, para fondos claros.

---

## NOTA — sustitución / discrepancia de fuentes

El usuario mencionó **Questrial** como fuente principal. El sistema documentado en el repo Kronos (`kronos-design-system`) usa, en cambio, **Instrument Sans + Geist Mono**, con un sistema tipográfico completo construido alrededor de esos pesos (`400/700/800`) y escalas. Questrial es de un solo peso (`400`) y rompería el headline `800` que es la firma del sistema. **Se construyó con Instrument Sans + Geist Mono** (fuentes self-hosted reales, importadas del repo). → **Confirma con el usuario** si quiere migrar a Questrial (requeriría rediseñar la jerarquía de pesos) o mantener Instrument Sans. Ver "Caveats" al entregar.

---

## Índice / manifiesto

**Raíz**
- `styles.css` — punto de entrada global (solo `@import`).
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css` (clases firmadas).
- `fonts/` — `InstrumentSans-Variable.ttf`, `GeistMono-Variable.ttf`.
- `assets/logos/` — logos naranjo y gris.
- `readme.md` — este archivo. `SKILL.md` — skill descargable para Claude Code.

**Componentes** (`components/`, React, namespace `window.KronosMiningDesignSystem_*`)
- `core/` — **Button** (primary/outline), **TechLabel** (`◆ label ─── coord`), **Badge** (outline/accent/solid + dot), **Stat** (métrica inline), **BlueprintGrid** (fondo decorativo).
- `cards/` — **Card** (proyecto/servicio, meta mono + badges).
- `forms/` — **Input** (label mono, focus accent, multiline).

**UI kit** (`ui_kits/`)
- `kronos-web/` — sitio de marketing interactivo (4 vistas: Inicio, Servicios, Proyectos, Contacto) con hero defense-tech, alianzas, catálogo filtrable y formulario de contacto. `index.html` + `common.jsx` + `screens.jsx` + `contacto.jsx`.

**Guidelines** (`guidelines/`) — 16 specimen cards (Colors, Type, Spacing, Brand) que pueblan la pestaña Design System.

---

**Última reconstrucción:** desde `sescanella/kronos-design-system@main`. Componente canónico de referencia en el repo original: `src/components/CTASection.astro`.
