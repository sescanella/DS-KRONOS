import * as React from "react";

/** Métrica inline para heros (valor oversized + label mono). */
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Valor destacado, ej. "+30.000" o "316" */
  value: React.ReactNode;
  /** Label técnica uppercase, ej. "Spools fabricados" */
  label: string;
}

export function Stat(props: StatProps): JSX.Element;
