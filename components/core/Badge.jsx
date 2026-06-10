import React from "react";

/**
 * Kronos Mining — Badge / Tag técnico
 * Chip de metadata en Geist Mono uppercase. Reemplaza las pills redondeadas
 * legacy por labels técnicas con dot opcional. Tonos cromáticos (outline/
 * accent/solid) + tonos de estado operacional (operativo/proceso/precaucion/
 * critico), todos pensados sobre fondo oscuro.
 */
export function Badge({ children, tone = "outline", dot = false, className = "", ...rest }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5em",
    fontFamily: "var(--font-mono)",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    padding: "0.4em 0.75em",
    borderRadius: "var(--radius-sm)",
    lineHeight: 1,
    whiteSpace: "nowrap",
  };
  // Estado: texto = tono, fondo = mezcla 12% sobre el navy, borde = mezcla 35%.
  const status = (v) => ({
    color: v,
    background: `color-mix(in oklab, ${v} 12%, transparent)`,
    border: `1px solid color-mix(in oklab, ${v} 35%, transparent)`,
  });
  const tones = {
    outline: { color: "rgba(255,255,255,0.7)", border: "1px solid var(--border-on-dark)" },
    accent: { color: "var(--color-accent)", border: "1px solid rgba(255,91,0,0.4)", background: "rgba(255,91,0,0.08)" },
    solid: { color: "#fff", background: "var(--color-accent)" },
    operativo: status("var(--status-operativo)"),
    proceso: status("var(--status-proceso)"),
    precaucion: status("var(--status-precaucion)"),
    critico: status("var(--status-critico)"),
  };
  const dotColor = tone === "solid" ? "#fff" : (tones[tone] && tones[tone].color) || "var(--color-accent)";
  return (
    <span style={{ ...base, ...tones[tone] }} className={className} {...rest}>
      {dot ? (
        <span aria-hidden="true" style={{ fontSize: "6px", color: dotColor }}>●</span>
      ) : null}
      {children}
    </span>
  );
}
