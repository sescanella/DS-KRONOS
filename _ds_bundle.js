/* @ds-bundle: {"format":3,"namespace":"KronosMiningDesignSystem_ae3a79","components":[{"name":"Card","sourcePath":"components/cards/Card.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"BlueprintGrid","sourcePath":"components/core/BlueprintGrid.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"TechLabel","sourcePath":"components/core/TechLabel.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"}],"sourceHashes":{"components/cards/Card.jsx":"208fca137f4f","components/core/Badge.jsx":"42e174196e8a","components/core/BlueprintGrid.jsx":"1d90624a8a6c","components/core/Button.jsx":"c69a928e94d7","components/core/Stat.jsx":"d083d8550929","components/core/TechLabel.jsx":"5732d530fe01","components/forms/Input.jsx":"8d6dbdb39f44","ui_kits/kronos-web/common.jsx":"db0f5d1b67c5","ui_kits/kronos-web/contacto.jsx":"09c5452aaa05","ui_kits/kronos-web/screens.jsx":"d5a130efad80"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.KronosMiningDesignSystem_ae3a79 = window.KronosMiningDesignSystem_ae3a79 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kronos Mining — Badge / Tag técnico
 * Chip de metadata en Geist Mono uppercase. Reemplaza las pills redondeadas
 * legacy por labels técnicas con dot opcional. Tonos cromáticos (outline/
 * accent/solid) + tonos de estado operacional (operativo/proceso/precaucion/
 * critico), todos pensados sobre fondo oscuro.
 */
function Badge({
  children,
  tone = "outline",
  dot = false,
  className = "",
  ...rest
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5em",
    fontFamily: "var(--font-mono)",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    padding: "0.4em 0.75em",
    borderRadius: "var(--radius-sm)",
    lineHeight: 1,
    whiteSpace: "nowrap"
  };
  // Estado: texto = tono, fondo = mezcla 12% sobre el navy, borde = mezcla 35%.
  const status = v => ({
    color: v,
    background: `color-mix(in oklab, ${v} 12%, transparent)`,
    border: `1px solid color-mix(in oklab, ${v} 35%, transparent)`
  });
  const tones = {
    outline: {
      color: "rgba(255,255,255,0.7)",
      border: "1px solid var(--border-on-dark)"
    },
    accent: {
      color: "var(--color-accent)",
      border: "1px solid rgba(255,91,0,0.4)",
      background: "rgba(255,91,0,0.08)"
    },
    solid: {
      color: "#fff",
      background: "var(--color-accent)"
    },
    operativo: status("var(--status-operativo)"),
    proceso: status("var(--status-proceso)"),
    precaucion: status("var(--status-precaucion)"),
    critico: status("var(--status-critico)")
  };
  const dotColor = tone === "solid" ? "#fff" : tones[tone] && tones[tone].color || "var(--color-accent)";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      ...tones[tone]
    },
    className: className
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: "6px",
      color: dotColor
    }
  }, "\u25CF") : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/cards/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kronos Mining — Card
 * Card técnica de proyecto/servicio en el lenguaje "aligned": superficie
 * oscura, borde fino (no shadow ni rounded-xl), meta técnica en Geist Mono
 * (ID + ubicación), título sentence-case, fila de badges. Hover: borde accent.
 */
function Card({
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
  const props = href ? {
    href
  } : {};
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `kronos-card ${className}`,
    style: {
      display: "block",
      textDecoration: "none",
      background: "rgba(255,255,255,0.02)",
      border: "1px solid var(--border-on-dark-soft)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      transition: "border-color var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)"
    }
  }, props, rest), image ? /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "16 / 10",
      background: `var(--color-primary-dark) center/cover`,
      backgroundImage: `linear-gradient(180deg, rgba(5,38,80,0) 40%, rgba(5,38,80,0.85) 100%), url(${image})`,
      backgroundSize: "cover"
    }
  }) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "1.25rem 1.35rem 1.4rem"
    }
  }, code ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "var(--color-accent)",
      marginBottom: "0.6rem"
    }
  }, code) : null, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "1.15rem",
      fontWeight: 700,
      lineHeight: 1.2,
      color: "#fff",
      margin: "0 0 0.55rem"
    }
  }, title) : null, meta ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      letterSpacing: "0.04em",
      color: "var(--text-on-dark-meta)",
      marginBottom: tags.length ? "0.85rem" : 0
    }
  }, meta) : null, children ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.9rem",
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.55)",
      margin: "0 0 0.85rem"
    }
  }, children) : null, tags.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.4rem"
    }
  }, tags.map((t, i) => /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    key: i,
    tone: "outline"
  }, t))) : null));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/BlueprintGrid.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kronos Mining — BlueprintGrid
 * Grid blueprint decorativo (background) para secciones oscuras. Refuerza
 * el mood técnico sin ruido. Posición absoluta, pointer-events none, con
 * máscara radial que desvanece los bordes. Consume la clase global
 * .kronos-blueprint (tokens/base.css).
 */
function BlueprintGrid({
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `kronos-blueprint ${className}`,
    "aria-hidden": "true"
  }, rest));
}
Object.assign(__ds_scope, { BlueprintGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/BlueprintGrid.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kronos Mining — Button
 * Botones firmados del sistema. Dos variantes canónicas:
 *  - primary: accent + shimmer sweep + glow pulse (máx. 1 por sección)
 *  - outline: borde fino + liquid fill clip-path (CTA secundario)
 * Las animaciones viven en clases globales .btn-kronos-* (tokens/base.css)
 * y respetan prefers-reduced-motion.
 */
function Button({
  variant = "primary",
  as = "button",
  href,
  children,
  arrow = true,
  className = "",
  ...rest
}) {
  const Tag = href ? "a" : as;
  const props = href ? {
    href,
    ...rest
  } : rest;
  if (variant === "outline") {
    return /*#__PURE__*/React.createElement(Tag, _extends({
      className: `btn-kronos-outline ${className}`
    }, props), /*#__PURE__*/React.createElement("span", {
      className: "btn-kronos-outline__fill",
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("span", {
      className: "btn-kronos-outline__label"
    }, children), arrow ? /*#__PURE__*/React.createElement("span", {
      className: "btn-kronos-outline__label",
      "aria-hidden": "true",
      style: {
        position: "relative",
        zIndex: 2
      }
    }, "\u2192") : null);
  }
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `btn-kronos-primary ${className}`
  }, props), /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__label"
  }, children), arrow ? /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__arrow",
    "aria-hidden": "true"
  }, "\u2192") : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kronos Mining — Stat
 * Métrica inline para heros de páginas internas (DESIGN.md §7.2).
 * Valor oversized Instrument Sans 800 + label técnica Geist Mono.
 * Usar en filas de 3–4 máx, con divider vertical entre ellas.
 */
function Stat({
  value,
  label,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "0.35rem"
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
      lineHeight: 1,
      letterSpacing: "-0.02em",
      color: "#ffffff",
      fontVariantNumeric: "tabular-nums"
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.4)",
      lineHeight: 1.4
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/core/TechLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kronos Mining — TechLabel
 * Label técnica firmada: ◆ LABEL ─── coord. Abre secciones hero/CTA con
 * metadata estilo "technical panel" (patrón Anduril). El texto es libre
 * y contextual (CONTACTO, SERVICIOS, CATÁLOGO…). Geist Mono, uppercase.
 */
function TechLabel({
  label,
  coord,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `kronos-meta ${className}`
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "kronos-meta__tick",
    "aria-hidden": "true"
  }, "\u25C6"), /*#__PURE__*/React.createElement("span", {
    className: "kronos-meta__label"
  }, label), coord ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "kronos-meta__divider",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "kronos-meta__coord"
  }, coord)) : null);
}
Object.assign(__ds_scope, { TechLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TechLabel.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kronos Mining — Input
 * Campo de formulario industrial sobre fondo oscuro: label técnica en
 * Geist Mono uppercase, field translúcido con borde fino que sube a accent
 * en focus. Soporta textarea via multiline.
 */
function Input({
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
    ...style
  };
  const onFocus = e => {
    e.target.style.borderColor = "var(--color-accent)";
    e.target.style.background = "rgba(255,255,255,0.05)";
  };
  const onBlur = e => {
    e.target.style.borderColor = "var(--border-on-dark)";
    e.target.style.background = "rgba(255,255,255,0.03)";
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    className: className,
    style: {
      display: "block"
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "var(--text-on-dark-meta)",
      marginBottom: "0.55rem"
    }
  }, label) : null, multiline ? /*#__PURE__*/React.createElement("textarea", _extends({
    id: id,
    rows: 4,
    style: fieldStyle,
    onFocus: onFocus,
    onBlur: onBlur
  }, rest)) : /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    style: fieldStyle,
    onFocus: onFocus,
    onBlur: onBlur
  }, rest)), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      color: "var(--text-on-dark-footer)",
      marginTop: "0.45rem",
      letterSpacing: "0.04em"
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/kronos-web/common.jsx
try { (() => {
/* =========================================================================
   Kronos Mining — Web (marketing) UI Kit · screens
   Defense-tech industrial. Compone las clases globales firmadas del sistema
   (.btn-kronos-*, .kronos-meta, .kronos-footer, .kronos-blueprint) + patrones
   inline que reflejan los componentes Badge / Stat / Card del bundle.
   ========================================================================= */

const NAV = [{
  id: "inicio",
  label: "Inicio"
}, {
  id: "servicios",
  label: "Servicios"
}, {
  id: "proyectos",
  label: "Proyectos"
}, {
  id: "contacto",
  label: "Contacto"
}];

/* ---------- small inline primitives (mirror of bundle components) ---------- */
function Badge({
  children,
  tone = "outline",
  dot = false
}) {
  const tones = {
    outline: {
      color: "rgba(255,255,255,0.7)",
      border: "1px solid var(--border-on-dark)"
    },
    accent: {
      color: "var(--color-accent)",
      border: "1px solid rgba(255,91,0,0.4)",
      background: "rgba(255,91,0,0.08)"
    },
    solid: {
      color: "#fff",
      background: "var(--color-accent)"
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.5em",
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      padding: "0.4em 0.75em",
      borderRadius: "var(--radius-sm)",
      lineHeight: 1,
      whiteSpace: "nowrap",
      ...tones[tone]
    }
  }, dot ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: "6px",
      color: tone === "solid" ? "#fff" : "var(--color-accent)"
    }
  }, "\u25CF") : null, children);
}
function TechLabel({
  label,
  coord
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "kronos-meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kronos-meta__tick",
    "aria-hidden": "true"
  }, "\u25C6"), /*#__PURE__*/React.createElement("span", {
    className: "kronos-meta__label"
  }, label), coord ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "kronos-meta__divider",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "kronos-meta__coord"
  }, coord)) : null);
}
function Stat({
  value,
  label
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "0.35rem"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
      lineHeight: 1,
      letterSpacing: "-0.02em",
      color: "#fff",
      fontVariantNumeric: "tabular-nums"
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.4)",
      lineHeight: 1.4
    }
  }, label));
}
function Divider() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "1px",
      height: "2.4rem",
      background: "rgba(255,255,255,0.15)",
      flex: "0 0 1px"
    },
    className: "km-vdiv"
  });
}
const SECTION_PAD = {
  padding: "clamp(3.5rem, 7vw, 6rem) var(--site-gutter)"
};
const INNER = {
  maxWidth: "var(--content-max)",
  margin: "0 auto",
  width: "100%"
};

/* ============================ HEADER ============================ */
function Header({
  active,
  onNav,
  scrolled
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 100,
      background: scrolled ? "rgba(5,38,80,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border-on-dark-soft)" : "1px solid transparent",
      transition: "all var(--dur-base) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...INNER,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "var(--header-height)",
      paddingInline: "var(--site-gutter)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#inicio",
    onClick: e => {
      e.preventDefault();
      onNav("inicio");
    },
    style: {
      display: "flex",
      alignItems: "center",
      gap: "0.6rem",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/km-logo-naranjo.png",
    alt: "Kronos Mining",
    style: {
      height: "26px",
      width: "auto"
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "2rem"
    },
    className: "km-nav"
  }, NAV.map(n => /*#__PURE__*/React.createElement("a", {
    key: n.id,
    href: "#" + n.id,
    onClick: e => {
      e.preventDefault();
      onNav(n.id);
    },
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.9rem",
      fontWeight: 500,
      letterSpacing: "0.01em",
      textDecoration: "none",
      color: active === n.id ? "#fff" : "rgba(255,255,255,0.6)",
      position: "relative",
      paddingBottom: "3px",
      transition: "color var(--dur-base) var(--ease-out)"
    }
  }, n.label, active === n.id ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 0,
      bottom: 0,
      width: "100%",
      height: "1px",
      background: "var(--color-accent)"
    }
  }) : null))), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    onClick: e => {
      e.preventDefault();
      onNav("contacto");
    },
    className: "btn-kronos-primary km-header-cta",
    style: {
      padding: "0.65rem 1.15rem",
      fontSize: "0.78rem",
      animation: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__label"
  }, "Agendar visita"), /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__arrow",
    "aria-hidden": "true"
  }, "\u2192"))));
}

/* ============================ HOME ============================ */
function HomeScreen({
  onNav
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      overflow: "hidden",
      minHeight: "calc(100vh - var(--header-height))",
      display: "flex",
      alignItems: "center",
      background: "radial-gradient(120% 90% at 80% 10%, #0A4C95 0%, #083A75 32%, #052650 68%)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "kronos-blueprint",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      top: "-10%",
      right: "-5%",
      width: "45%",
      height: "70%",
      background: "radial-gradient(circle, rgba(255,91,0,0.14) 0%, transparent 65%)",
      filter: "blur(20px)",
      zIndex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...INNER,
      position: "relative",
      zIndex: 20,
      paddingBlock: "clamp(3rem,6vw,5rem)"
    }
  }, /*#__PURE__*/React.createElement(TechLabel, {
    label: "Portada \u2014 Faenas mineras",
    coord: "-33.45\xB0S / -70.66\xB0W"
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "clamp(2.8rem, 9vw, 7rem)",
      lineHeight: 0.95,
      letterSpacing: "-0.02em",
      textTransform: "uppercase",
      color: "#fff",
      margin: "clamp(1.5rem,3vw,2.5rem) 0 0",
      maxWidth: "16ch"
    }
  }, "Ingenier\xEDa que ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent)"
    }
  }, "resiste.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "clamp(1rem,1.15vw,1.25rem)",
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.6)",
      maxWidth: "52ch",
      margin: "clamp(1.5rem,3vw,2rem) 0 0"
    }
  }, "Dise\xF1amos, fabricamos e instalamos piping y spools certificados ASME y revestimientos anticorrosivos para la industria minera m\xE1s exigente de Chile."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-actions-gap)",
      margin: "clamp(2rem,4vw,2.75rem) 0 0"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    onClick: e => {
      e.preventDefault();
      onNav("contacto");
    },
    className: "btn-kronos-primary"
  }, /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__label"
  }, "Agendar visita"), /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__arrow",
    "aria-hidden": "true"
  }, "\u2192")), /*#__PURE__*/React.createElement("a", {
    href: "#proyectos",
    onClick: e => {
      e.preventDefault();
      onNav("proyectos");
    },
    className: "btn-kronos-outline"
  }, /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-outline__fill",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-outline__label"
  }, "Ver proyectos"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "clamp(1.25rem,3vw,2.5rem)",
      margin: "clamp(2.75rem,5vw,3.5rem) 0 0",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "+30.000",
    label: "Spools fabricados"
  }), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement(Stat, {
    value: "+70.000 m\xB2",
    label: "Revestidos"
  }), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement(Stat, {
    value: "316",
    label: "D\xEDas sin accidentes"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 20,
      padding: "0.9rem var(--site-gutter)",
      borderTop: "1px solid var(--border-on-dark-soft)",
      background: "rgba(5,38,80,0.5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...INNER
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "kronos-footer"
  }, /*#__PURE__*/React.createElement("span", null, "Kronos Mining \xB7 Santiago, Chile"), /*#__PURE__*/React.createElement("span", {
    className: "kronos-footer__dot",
    "aria-hidden": "true"
  }, "\u25CF"), /*#__PURE__*/React.createElement("span", null, "ISO 9001 / 14001 / 45001"), /*#__PURE__*/React.createElement("span", {
    className: "kronos-footer__dot",
    "aria-hidden": "true"
  }, "\u25CF"), /*#__PURE__*/React.createElement("span", null, "Est. 2016"))))), /*#__PURE__*/React.createElement("section", {
    className: "kronos-surface-paper",
    style: {
      ...SECTION_PAD,
      background: "var(--surface-paper)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: INNER
  }, /*#__PURE__*/React.createElement(TechLabelLight, {
    label: "Alcance global \u2014 Alianzas",
    coord: "ES \xB7 DE \xB7 CL"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
      gap: "1.25rem",
      marginTop: "2rem"
    }
  }, [{
    c: "ACE Coatings",
    t: "Tecnología en poliurea",
    o: "España",
    id: "Partner 01"
  }, {
    c: "PM Piping",
    t: "Tecnología CLAD bimetálica",
    o: "Alemania",
    id: "Partner 02"
  }, {
    c: "Kronos Mining",
    t: "Fabricación e instalación",
    o: "Chile",
    id: "Casa matriz"
  }].map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "#fff",
      border: "1px solid var(--color-neutral-200)",
      borderRadius: "var(--radius-md)",
      padding: "1.5rem 1.5rem 1.65rem"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "var(--color-accent)",
      marginBottom: "0.7rem"
    }
  }, a.id), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "1.3rem",
      fontWeight: 700,
      color: "var(--text-strong)"
    }
  }, a.c), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.95rem",
      color: "var(--text-body)",
      marginTop: "0.35rem"
    }
  }, a.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      letterSpacing: "0.06em",
      color: "var(--text-muted)",
      marginTop: "1rem"
    }
  }, a.o)))))));
}

/* TechLabel sobre fondo claro */
function TechLabelLight({
  label,
  coord
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent)",
      fontSize: "10px",
      lineHeight: 1
    },
    "aria-hidden": "true"
  }, "\u25C6"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      fontWeight: 600,
      letterSpacing: "0.3em",
      textTransform: "uppercase",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "0 0 60px",
      height: "1px",
      background: "var(--color-neutral-300)"
    },
    "aria-hidden": "true",
    className: "km-vdiv"
  }), coord ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      letterSpacing: "0.08em",
      color: "var(--text-muted)"
    }
  }, coord) : null);
}
Object.assign(window, {
  NAV,
  Header,
  HomeScreen,
  Badge,
  TechLabel,
  TechLabelLight,
  Stat,
  Divider,
  SECTION_PAD,
  INNER
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/kronos-web/common.jsx", error: String((e && e.message) || e) }); }

// ui_kits/kronos-web/contacto.jsx
try { (() => {
/* =========================================================================
   Kronos Mining — Web UI Kit · Contacto (form interactivo)
   ========================================================================= */
const {
  Badge: KBadge,
  TechLabel: KTechLabel,
  SECTION_PAD: KPAD,
  INNER: KINNER
} = window;
function Input({
  label,
  id,
  multiline,
  hint,
  value,
  onChange,
  placeholder
}) {
  const [focus, setFocus] = React.useState(false);
  const field = {
    width: "100%",
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    color: "#fff",
    background: focus ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.03)",
    border: "1px solid " + (focus ? "var(--color-accent)" : "var(--border-on-dark)"),
    borderRadius: "var(--radius-sm)",
    padding: "0.8rem 0.9rem",
    outline: "none",
    boxSizing: "border-box",
    transition: "all var(--dur-base) var(--ease-out)",
    resize: multiline ? "vertical" : undefined
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "var(--text-on-dark-meta)",
      marginBottom: "0.55rem"
    }
  }, label), multiline ? /*#__PURE__*/React.createElement("textarea", {
    id: id,
    rows: 4,
    style: field,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }) : /*#__PURE__*/React.createElement("input", {
    id: id,
    style: field,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      color: "var(--text-on-dark-footer)",
      marginTop: "0.45rem",
      letterSpacing: "0.04em"
    }
  }, hint) : null);
}
function ContactoScreen() {
  const [form, setForm] = React.useState({
    empresa: "",
    email: "",
    msg: ""
  });
  const [sent, setSent] = React.useState(false);
  const set = k => e => setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  const ready = form.empresa && form.email;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      background: "radial-gradient(120% 100% at 20% 0%, #0A4C95 0%, #083A75 35%, #052650 72%)",
      minHeight: "calc(100vh - var(--header-height))"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "kronos-blueprint",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      ...KPAD,
      position: "relative",
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...KINNER,
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      gap: "clamp(2rem,5vw,4.5rem)",
      alignItems: "start"
    },
    className: "km-contact-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(KTechLabel, {
    label: "Sistema 05 \u2014 Contacto",
    coord: "-33.45\xB0S / -70.66\xB0W"
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "clamp(2.2rem,5.5vw,4.2rem)",
      lineHeight: 0.95,
      letterSpacing: "-0.02em",
      textTransform: "uppercase",
      color: "#fff",
      margin: "1.5rem 0 0",
      maxWidth: "13ch"
    }
  }, "Hablemos de tu ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent)"
    }
  }, "faena.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "clamp(1rem,1.15vw,1.2rem)",
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.6)",
      maxWidth: "44ch",
      margin: "1.5rem 0 0"
    }
  }, "Coordina una visita t\xE9cnica a nuestra planta en Santiago o cu\xE9ntanos el alcance del proyecto. Respondemos en menos de 24 horas h\xE1biles."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "0.85rem",
      marginTop: "2.5rem"
    }
  }, [["Planta", "Santiago, Región Metropolitana, Chile"], ["Certificaciones", "ISO 9001 / 14001 / 45001"], ["Desde", "2016 · +610 proyectos realizados"]].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      gap: "1rem",
      alignItems: "baseline"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "var(--text-on-dark-meta)",
      width: "120px",
      flex: "0 0 120px"
    }
  }, r[0]), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.95rem",
      color: "rgba(255,255,255,0.85)"
    }
  }, r[1]))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(5,38,80,0.45)",
      border: "1px solid var(--border-on-dark-soft)",
      borderRadius: "var(--radius-md)",
      padding: "clamp(1.5rem,3vw,2.25rem)"
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "2.5rem 1rem"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "10px"
    }
  }, /*#__PURE__*/React.createElement(KBadge, {
    tone: "accent",
    dot: true
  }, "Recibido")), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "1.6rem",
      textTransform: "uppercase",
      letterSpacing: "-0.01em",
      color: "#fff",
      margin: "1.25rem 0 0.5rem"
    }
  }, "Solicitud enviada"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.95rem",
      color: "rgba(255,255,255,0.6)",
      margin: 0
    }
  }, "Te contactaremos a ", form.email, "."), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setSent(false);
      setForm({
        empresa: "",
        email: "",
        msg: ""
      });
    },
    className: "btn-kronos-outline",
    style: {
      marginTop: "1.75rem"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-outline__fill",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-outline__label"
  }, "Nueva solicitud"))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "1.25rem"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    id: "empresa",
    label: "Empresa / Faena",
    placeholder: "Ej. Minera Los Pelambres",
    value: form.empresa,
    onChange: set("empresa")
  }), /*#__PURE__*/React.createElement(Input, {
    id: "email",
    label: "Email corporativo",
    placeholder: "nombre@empresa.cl",
    value: form.email,
    onChange: set("email")
  }), /*#__PURE__*/React.createElement(Input, {
    id: "msg",
    label: "Mensaje",
    multiline: true,
    hint: "Cu\xE9ntanos el alcance del proyecto",
    placeholder: "Necesitamos spools ASME para\u2026",
    value: form.msg,
    onChange: set("msg")
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => ready && setSent(true),
    className: "btn-kronos-primary",
    disabled: !ready,
    style: {
      justifyContent: "center",
      opacity: ready ? 1 : 0.5,
      cursor: ready ? "pointer" : "not-allowed",
      animation: ready ? undefined : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__label"
  }, "Enviar solicitud"), /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-primary__arrow",
    "aria-hidden": "true"
  }, "\u2192")))))));
}
window.ContactoScreen = ContactoScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/kronos-web/contacto.jsx", error: String((e && e.message) || e) }); }

// ui_kits/kronos-web/screens.jsx
try { (() => {
/* =========================================================================
   Kronos Mining — Web UI Kit · Servicios / Proyectos / Contacto
   ========================================================================= */
const {
  Badge,
  TechLabel,
  Stat,
  Divider,
  SECTION_PAD,
  INNER
} = window;

/* ============================ SERVICIOS ============================ */
function ServiciosScreen({
  onNav
}) {
  const services = [{
    id: "Servicio 01",
    t: "Piping & Spools ASME",
    d: "Fabricación e instalación de líneas de proceso certificadas ASME B31.3 para faenas mineras y plantas industriales.",
    tags: ["ASME B31.3", "CLAD bimetálica", "PM Piping"],
    m: "+30.000 spools"
  }, {
    id: "Servicio 02",
    t: "Revestimientos anticorrosivos",
    d: "Protección de alta resistencia con tecnología en poliurea ACE Coatings para estanques, canaletas y estructuras.",
    tags: ["Poliurea", "ACE Coatings", "Anticorrosivo"],
    m: "+70.000 m²"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "kronos-surface-dark",
    style: {
      background: "var(--surface-dark)",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "kronos-blueprint",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      ...SECTION_PAD,
      position: "relative",
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: INNER
  }, /*#__PURE__*/React.createElement(TechLabel, {
    label: "Servicios \u2014 Sistemas",
    coord: "ASME \xB7 ISO \xB7 CL"
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "clamp(2rem,5vw,3.5rem)",
      lineHeight: 0.98,
      letterSpacing: "-0.02em",
      textTransform: "uppercase",
      color: "#fff",
      margin: "1.5rem 0 0",
      maxWidth: "18ch"
    }
  }, "Dos l\xEDneas, un mismo ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent)"
    }
  }, "est\xE1ndar.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
      gap: "1.25rem",
      marginTop: "3rem"
    }
  }, services.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "rgba(255,255,255,0.02)",
      border: "1px solid var(--border-on-dark-soft)",
      borderRadius: "var(--radius-md)",
      padding: "1.75rem 1.85rem 2rem",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "var(--color-accent)"
    }
  }, s.id), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "1.5rem",
      color: "#fff",
      letterSpacing: "-0.02em"
    }
  }, s.m)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#fff",
      margin: "1.1rem 0 0",
      lineHeight: 1.15
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.95rem",
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.55)",
      margin: "0.75rem 0 1.4rem",
      flex: 1
    }
  }, s.d), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.45rem",
      marginBottom: "1.5rem"
    }
  }, s.tags.map((t, j) => /*#__PURE__*/React.createElement(Badge, {
    key: j,
    tone: "outline"
  }, t))), /*#__PURE__*/React.createElement("a", {
    href: "#proyectos",
    onClick: e => {
      e.preventDefault();
      onNav("proyectos");
    },
    className: "btn-kronos-outline",
    style: {
      alignSelf: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-outline__fill",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "btn-kronos-outline__label"
  }, "Ver alcance"))))))));
}

/* ============================ PROYECTOS ============================ */
function ProyectosScreen({
  onNav
}) {
  const [filter, setFilter] = React.useState("Todos");
  const filters = ["Todos", "Piping", "Revestimientos"];
  const projects = [{
    code: "Proyecto N.º 047",
    t: "Spools certificados ASME B31.3",
    m: "Lampa, RM · Completado 2024",
    cat: "Piping",
    tags: ["Piping", "ASME"],
    hue: "210"
  }, {
    code: "Proyecto N.º 052",
    t: "Revestimiento en poliurea de estanques",
    m: "Antofagasta · En ejecución",
    cat: "Revestimientos",
    tags: ["Revestimientos", "ACE"],
    hue: "24"
  }, {
    code: "Proyecto N.º 039",
    t: "Piping CLAD bimetálico planta concentradora",
    m: "Calama · Completado 2023",
    cat: "Piping",
    tags: ["Piping", "CLAD"],
    hue: "210"
  }, {
    code: "Proyecto N.º 041",
    t: "Protección anticorrosiva de canaletas",
    m: "Los Andes · Completado 2023",
    cat: "Revestimientos",
    tags: ["Revestimientos", "70.000 m²"],
    hue: "24"
  }];
  const shown = filter === "Todos" ? projects : projects.filter(p => p.cat === filter);
  return /*#__PURE__*/React.createElement("div", {
    className: "kronos-surface-paper",
    style: {
      background: "var(--surface-paper)"
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      ...SECTION_PAD
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: INNER
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent)",
      fontSize: "10px"
    },
    "aria-hidden": "true"
  }, "\u25C6"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      fontWeight: 600,
      letterSpacing: "0.3em",
      textTransform: "uppercase",
      color: "var(--text-strong)"
    }
  }, "Cat\xE1logo t\xE9cnico \u2014 Proyectos")), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 800,
      fontSize: "clamp(2rem,5vw,3.5rem)",
      lineHeight: 0.98,
      letterSpacing: "-0.02em",
      textTransform: "uppercase",
      color: "var(--text-strong)",
      margin: "1.5rem 0 0"
    }
  }, "Obras que ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent)"
    }
  }, "operan.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "0.5rem",
      marginTop: "2rem",
      flexWrap: "wrap"
    }
  }, filters.map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    onClick: () => setFilter(f),
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      padding: "0.55em 1em",
      borderRadius: "var(--radius-sm)",
      cursor: "pointer",
      border: filter === f ? "1px solid var(--color-accent)" : "1px solid var(--color-neutral-300)",
      background: filter === f ? "var(--color-accent)" : "transparent",
      color: filter === f ? "#fff" : "var(--text-muted)",
      transition: "all var(--dur-base) var(--ease-out)"
    }
  }, f))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
      gap: "1.25rem",
      marginTop: "1.75rem"
    }
  }, shown.map((p, i) => /*#__PURE__*/React.createElement("article", {
    key: i,
    style: {
      background: "#fff",
      border: "1px solid var(--color-neutral-200)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "16/10",
      background: `linear-gradient(160deg, hsl(${p.hue} 60% 28%), hsl(${p.hue} 70% 14%))`,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
      backgroundSize: "28px 28px"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: "12px",
      bottom: "12px"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "solid"
  }, p.cat))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "1.15rem 1.25rem 1.35rem"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "10px",
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color: "var(--color-accent)",
      marginBottom: "0.5rem"
    }
  }, p.code), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "1.05rem",
      fontWeight: 700,
      color: "var(--text-strong)",
      margin: "0 0 0.5rem",
      lineHeight: 1.25
    }
  }, p.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      color: "var(--text-muted)"
    }
  }, p.m))))))));
}
window.ServiciosScreen = ServiciosScreen;
window.ProyectosScreen = ProyectosScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/kronos-web/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.BlueprintGrid = __ds_scope.BlueprintGrid;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.TechLabel = __ds_scope.TechLabel;

__ds_ns.Input = __ds_scope.Input;

})();
