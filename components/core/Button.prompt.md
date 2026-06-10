**Button** — CTA firmado de Kronos. `primary` (accent, shimmer sweep + glow pulse, máximo 1 por sección) u `outline` (borde fino, liquid fill que invierte a azul en hover). Solo sobre fondos oscuros.

```jsx
<div style={{ display: "flex", gap: "1rem" }}>
  <Button variant="primary" href="/contacto">Agendar visita</Button>
  <Button variant="outline" href="/proyectos">Ver proyectos</Button>
</div>
```

Variantes: `variant="primary" | "outline"`. Props: `href` (render como `<a>`), `arrow` (flecha →, default true). El texto va en MAYÚSCULAS por las clases globales. No usar dos `primary` en la misma sección.
