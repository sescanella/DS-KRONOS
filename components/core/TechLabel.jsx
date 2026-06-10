import React from "react";

/**
 * Kronos Mining — TechLabel
 * Label técnica firmada: ◆ LABEL ─── coord. Abre secciones hero/CTA con
 * metadata estilo "technical panel" (patrón Anduril). El texto es libre
 * y contextual (CONTACTO, SERVICIOS, CATÁLOGO…). Geist Mono, uppercase.
 */
export function TechLabel({ label, coord, className = "", ...rest }) {
  return (
    <div className={`kronos-meta ${className}`} {...rest}>
      <span className="kronos-meta__tick" aria-hidden="true">◆</span>
      <span className="kronos-meta__label">{label}</span>
      {coord ? (
        <>
          <div className="kronos-meta__divider" aria-hidden="true"></div>
          <span className="kronos-meta__coord">{coord}</span>
        </>
      ) : null}
    </div>
  );
}
