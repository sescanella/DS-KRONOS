import React from "react";
import { Badge } from "../core/Badge.jsx";

/**
 * Kronos Mining — Card
 * Card técnica de proyecto/servicio en el lenguaje "aligned": superficie
 * oscura, borde fino (no shadow ni rounded-xl), meta técnica en Geist Mono
 * (ID + ubicación), título sentence-case, fila de badges. Hover: borde accent.
 */
export function Card({
  code,
  title,
  meta,
  tags = [],
  children,
  image,
  href,
  className = "",
  ...rest
}) {
  const Tag = href ? "a" : "div";
  const props = href ? { href } : {};
  return (
    <Tag
      className={`kronos-card ${className}`}
      style={{
        display: "block",
        textDecoration: "none",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid var(--border-on-dark-soft)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        transition: "border-color var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)",
      }}
      {...props}
      {...rest}
    >
      {image ? (
        <div
          style={{
            aspectRatio: "16 / 10",
            background: `var(--color-primary-dark) center/cover`,
            backgroundImage: `linear-gradient(180deg, rgba(5,38,80,0) 40%, rgba(5,38,80,0.85) 100%), url(${image})`,
            backgroundSize: "cover",
          }}
        />
      ) : null}
      <div style={{ padding: "1.25rem 1.35rem 1.4rem" }}>
        {code ? (
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: "0.6rem",
            }}
          >
            {code}
          </div>
        ) : null}
        {title ? (
          <h3
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1.15rem",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#fff",
              margin: "0 0 0.55rem",
            }}
          >
            {title}
          </h3>
        ) : null}
        {meta ? (
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.04em",
              color: "var(--text-on-dark-meta)",
              marginBottom: tags.length ? "0.85rem" : 0,
            }}
          >
            {meta}
          </div>
        ) : null}
        {children ? (
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", lineHeight: 1.6, color: "rgba(255,255,255,0.55)", margin: "0 0 0.85rem" }}>
            {children}
          </p>
        ) : null}
        {tags.length ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {tags.map((t, i) => (
              <Badge key={i} tone="outline">{t}</Badge>
            ))}
          </div>
        ) : null}
      </div>
    </Tag>
  );
}
