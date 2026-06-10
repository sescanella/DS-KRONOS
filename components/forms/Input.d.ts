import * as React from "react";

/** Campo de formulario industrial (label mono + field translúcido, focus accent). */
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement & HTMLTextAreaElement> {
  /** Label técnica uppercase (Geist Mono) */
  label?: string;
  /** id que conecta label y field */
  id?: string;
  /** Render como <textarea> */
  multiline?: boolean;
  /** Texto de ayuda bajo el campo */
  hint?: string;
}

export function Input(props: InputProps): JSX.Element;
