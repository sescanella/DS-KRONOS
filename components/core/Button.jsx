import React from "react";

/**
 * Kronos Mining — Button
 * Botones firmados del sistema. Dos variantes canónicas:
 *  - primary: accent + shimmer sweep + glow pulse (máx. 1 por sección)
 *  - outline: borde fino + liquid fill clip-path (CTA secundario)
 * Las animaciones viven en clases globales .btn-kronos-* (tokens/base.css)
 * y respetan prefers-reduced-motion.
 */
export function Button({
  variant = "primary",
  as = "button",
  href,
  children,
  arrow = true,
  className = "",
  ...rest
}) {
  const Tag = href ? "a" : as;
  const props = href ? { href, ...rest } : rest;

  if (variant === "outline") {
    return (
      <Tag className={`btn-kronos-outline ${className}`} {...props}>
        <span className="btn-kronos-outline__fill" aria-hidden="true"></span>
        <span className="btn-kronos-outline__label">{children}</span>
        {arrow ? (
          <span
            className="btn-kronos-outline__label"
            aria-hidden="true"
            style={{ position: "relative", zIndex: 2 }}
          >
            →
          </span>
        ) : null}
      </Tag>
    );
  }

  return (
    <Tag className={`btn-kronos-primary ${className}`} {...props}>
      <span className="btn-kronos-primary__label">{children}</span>
      {arrow ? (
        <span className="btn-kronos-primary__arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </Tag>
  );
}
