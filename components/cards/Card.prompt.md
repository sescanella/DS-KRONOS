**Card** — Card técnica de proyecto/servicio en el lenguaje "aligned": superficie oscura translúcida, borde fino (no shadow ni rounded-xl), meta técnica en Geist Mono, badges en lugar de pills. Hover sube el borde a accent.

```jsx
<Card
  code="Proyecto N.º 047"
  title="Spools certificados ASME B31.3"
  meta="Lampa, RM · Completado 2024"
  tags={["Piping", "ASME", "Minería"]}
  image="/img/proyecto.jpg"
  href="/proyectos/047"
/>
```

Composición sobre fondo oscuro. Usa `<Badge>` internamente para los tags. La imagen recibe un gradiente de oscurecido inferior para legibilidad.
