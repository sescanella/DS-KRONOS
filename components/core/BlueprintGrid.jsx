import React from "react";

/**
 * Kronos Mining — BlueprintGrid
 * Grid blueprint decorativo (background) para secciones oscuras. Refuerza
 * el mood técnico sin ruido. Posición absoluta, pointer-events none, con
 * máscara radial que desvanece los bordes. Consume la clase global
 * .kronos-blueprint (tokens/base.css).
 */
export function BlueprintGrid({ className = "", ...rest }) {
  return <div className={`kronos-blueprint ${className}`} aria-hidden="true" {...rest}></div>;
}
