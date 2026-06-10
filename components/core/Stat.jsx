import React from "react";

/**
 * Kronos Mining — Stat
 * Métrica inline para heros de páginas internas (DESIGN.md §7.2).
 * Valor oversized Instrument Sans 800 + label técnica Geist Mono.
 * Usar en filas de 3–4 máx, con divider vertical entre ellas.
 */
export function Stat({ value, label, className = "", ...rest }) {
  return (
    <div
      className={className}
      style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}
      {...rest}
    >
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 800,
          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color: "#ffffff",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.4)",
          lineHeight: 1.4,
        }}
      >
        {label}
      </span>
    </div>
  );
}
