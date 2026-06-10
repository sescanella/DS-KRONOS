import * as React from "react";

/** Chip técnico en Geist Mono uppercase (reemplaza pills legacy). */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** outline = borde sutil; accent = naranjo tenue; solid = fondo naranjo;
   *  operativo/proceso/precaucion/critico = tonos de estado operacional */
  tone?: "outline" | "accent" | "solid" | "operativo" | "proceso" | "precaucion" | "critico";
  /** Mostrar dot ● separador a la izquierda */
  dot?: boolean;
  children: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
