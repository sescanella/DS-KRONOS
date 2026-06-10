import * as React from "react";

/**
 * Botón firmado de Kronos Mining (primary shimmer / outline liquid-fill).
 *
 * @startingPoint section="Core" subtitle="CTA primario y secundario del sistema" viewport="700x160"
 */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  /** primary = accent + shimmer + glow (máx 1 por sección); outline = borde + liquid fill */
  variant?: "primary" | "outline";
  /** Render como <a> cuando se pasa href */
  href?: string;
  /** Elemento base si no hay href */
  as?: "button" | "a";
  /** Mostrar flecha → animada (default true) */
  arrow?: boolean;
  children: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
