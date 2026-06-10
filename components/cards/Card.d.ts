import * as React from "react";

/**
 * Card técnica de proyecto/servicio (lenguaje "aligned": borde fino, meta mono).
 *
 * @startingPoint section="Cards" subtitle="Card de proyecto con meta técnica y badges" viewport="380x420"
 */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Código técnico accent, ej. "PROYECTO N.º 047" */
  code?: string;
  /** Título sentence-case */
  title?: string;
  /** Meta técnica mono, ej. "Lampa, RM · Completado 2024" */
  meta?: string;
  /** Tags renderizados como <Badge> outline */
  tags?: string[];
  /** URL de imagen de cabecera (con gradiente de oscurecido) */
  image?: string;
  /** Render como <a> */
  href?: string;
  /** Descripción opcional */
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
