import React from "react";

/**
 * Kronos Mining — Input
 * Campo de formulario industrial sobre fondo oscuro: label técnica en
 * Geist Mono uppercase, field translúcido con borde fino que sube a accent
 * en focus. Soporta textarea via multiline.
 */
export function Input({
  label,
  id,
  multiline = false,
  hint,
  className = "",
  style,
  ...rest
}) {
  const fieldStyle = {
    width: "100%",
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    color: "#fff",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid var(--border-on-dark)",
    borderRadius: "var(--radius-sm)",
    padding: multiline ? "0.85rem 0.9rem" : "0.8rem 0.9rem",
    outline: "none",
    transition: "border-color var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)",
    resize: multiline ? "vertical" : undefined,
    ...style,
  };
  const onFocus = (e) => { e.target.style.borderColor = "var(--color-accent)"; e.target.style.background = "rgba(255,255,255,0.05)"; };
  const onBlur = (e) => { e.target.style.borderColor = "var(--border-on-dark)"; e.target.style.background = "rgba(255,255,255,0.03)"; };

  return (
    <label htmlFor={id} className={className} style={{ display: "block" }}>
      {label ? (
        <span
          style={{
            display: "block",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--text-on-dark-meta)",
            marginBottom: "0.55rem",
          }}
        >
          {label}
        </span>
      ) : null}
      {multiline ? (
        <textarea id={id} rows={4} style={fieldStyle} onFocus={onFocus} onBlur={onBlur} {...rest} />
      ) : (
        <input id={id} style={fieldStyle} onFocus={onFocus} onBlur={onBlur} {...rest} />
      )}
      {hint ? (
        <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-on-dark-footer)", marginTop: "0.45rem", letterSpacing: "0.04em" }}>
          {hint}
        </span>
      ) : null}
    </label>
  );
}
