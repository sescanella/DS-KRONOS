**BlueprintGrid** — Capa de fondo con grid técnico de 64px y máscara radial. Decorativo, refuerza el mood defense-tech en secciones oscuras. El contenedor padre debe ser `position: relative` y el contenido ir en `z-index` superior.

```jsx
<section style={{ position: "relative", background: "var(--surface-dark)" }}>
  <BlueprintGrid />
  <div style={{ position: "relative", zIndex: 20 }}>…contenido…</div>
</section>
```
