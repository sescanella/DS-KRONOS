**Stat** — Métrica inline para heros de páginas internas. Valor oversized (Instrument Sans 800) sobre label técnica (Geist Mono). Usar en filas de 3–4, con divider vertical de `1px × 2rem` rgba(255,255,255,0.15) entre items.

```jsx
<div style={{ display: "flex", gap: "2rem" }}>
  <Stat value="+30.000" label="Spools fabricados" />
  <Stat value="+70.000 m²" label="Revestidos" />
  <Stat value="316" label="Días sin accidentes" />
</div>
```

Solo sobre fondos oscuros. No usar en el home (que usa la ISO status bar).
