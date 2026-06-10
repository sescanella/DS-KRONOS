/* =========================================================================
   Kronos Mining — Web (marketing) UI Kit · screens
   Defense-tech industrial. Compone las clases globales firmadas del sistema
   (.btn-kronos-*, .kronos-meta, .kronos-footer, .kronos-blueprint) + patrones
   inline que reflejan los componentes Badge / Stat / Card del bundle.
   ========================================================================= */

const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "servicios", label: "Servicios" },
  { id: "proyectos", label: "Proyectos" },
  { id: "contacto", label: "Contacto" },
];

/* ---------- small inline primitives (mirror of bundle components) ---------- */
function Badge({ children, tone = "outline", dot = false }) {
  const tones = {
    outline: { color: "rgba(255,255,255,0.7)", border: "1px solid var(--border-on-dark)" },
    accent: { color: "var(--color-accent)", border: "1px solid rgba(255,91,0,0.4)", background: "rgba(255,91,0,0.08)" },
    solid: { color: "#fff", background: "var(--color-accent)" },
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5em", fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", padding: "0.4em 0.75em", borderRadius: "var(--radius-sm)", lineHeight: 1, whiteSpace: "nowrap", ...tones[tone] }}>
      {dot ? <span aria-hidden="true" style={{ fontSize: "6px", color: tone === "solid" ? "#fff" : "var(--color-accent)" }}>●</span> : null}
      {children}
    </span>
  );
}

function TechLabel({ label, coord }) {
  return (
    <div className="kronos-meta">
      <span className="kronos-meta__tick" aria-hidden="true">◆</span>
      <span className="kronos-meta__label">{label}</span>
      {coord ? <><div className="kronos-meta__divider" aria-hidden="true"></div><span className="kronos-meta__coord">{coord}</span></> : null}
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <span style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(1.6rem, 3vw, 2.4rem)", lineHeight: 1, letterSpacing: "-0.02em", color: "#fff", fontVariantNumeric: "tabular-nums" }}>{value}</span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", lineHeight: 1.4 }}>{label}</span>
    </div>
  );
}

function Divider() {
  return <div style={{ width: "1px", height: "2.4rem", background: "rgba(255,255,255,0.15)", flex: "0 0 1px" }} className="km-vdiv"></div>;
}

const SECTION_PAD = { padding: "clamp(3.5rem, 7vw, 6rem) var(--site-gutter)" };
const INNER = { maxWidth: "var(--content-max)", margin: "0 auto", width: "100%" };

/* ============================ HEADER ============================ */
function Header({ active, onNav, scrolled }) {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, background: scrolled ? "rgba(5,38,80,0.85)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", borderBottom: scrolled ? "1px solid var(--border-on-dark-soft)" : "1px solid transparent", transition: "all var(--dur-base) var(--ease-out)" }}>
      <div style={{ ...INNER, display: "flex", alignItems: "center", justifyContent: "space-between", height: "var(--header-height)", paddingInline: "var(--site-gutter)" }}>
        <a href="#inicio" onClick={(e) => { e.preventDefault(); onNav("inicio"); }} style={{ display: "flex", alignItems: "center", gap: "0.6rem", textDecoration: "none" }}>
          <img src="../../assets/logos/km-logo-naranjo.png" alt="Kronos Mining" style={{ height: "26px", width: "auto" }} />
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="km-nav">
          {NAV.map((n) => (
            <a key={n.id} href={"#" + n.id} onClick={(e) => { e.preventDefault(); onNav(n.id); }}
               style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", fontWeight: 500, letterSpacing: "0.01em", textDecoration: "none", color: active === n.id ? "#fff" : "rgba(255,255,255,0.6)", position: "relative", paddingBottom: "3px", transition: "color var(--dur-base) var(--ease-out)" }}>
              {n.label}
              {active === n.id ? <span style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "1px", background: "var(--color-accent)" }}></span> : null}
            </a>
          ))}
        </nav>
        <a href="#contacto" onClick={(e) => { e.preventDefault(); onNav("contacto"); }} className="btn-kronos-primary km-header-cta" style={{ padding: "0.65rem 1.15rem", fontSize: "0.78rem", animation: "none" }}>
          <span className="btn-kronos-primary__label">Agendar visita</span>
          <span className="btn-kronos-primary__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}

/* ============================ HOME ============================ */
function HomeScreen({ onNav }) {
  return (
    <div>
      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: "calc(100vh - var(--header-height))", display: "flex", alignItems: "center", background: "radial-gradient(120% 90% at 80% 10%, #0A4C95 0%, #083A75 32%, #052650 68%)" }}>
        <div className="kronos-blueprint" aria-hidden="true"></div>
        <div aria-hidden="true" style={{ position: "absolute", top: "-10%", right: "-5%", width: "45%", height: "70%", background: "radial-gradient(circle, rgba(255,91,0,0.14) 0%, transparent 65%)", filter: "blur(20px)", zIndex: 1 }}></div>
        <div style={{ ...INNER, position: "relative", zIndex: 20, paddingBlock: "clamp(3rem,6vw,5rem)" }}>
          <TechLabel label="Portada — Faenas mineras" coord="-33.45°S / -70.66°W" />
          <h1 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(2.8rem, 9vw, 7rem)", lineHeight: 0.95, letterSpacing: "-0.02em", textTransform: "uppercase", color: "#fff", margin: "clamp(1.5rem,3vw,2.5rem) 0 0", maxWidth: "16ch" }}>
            Ingeniería que <span style={{ color: "var(--color-accent)" }}>resiste.</span>
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(1rem,1.15vw,1.25rem)", lineHeight: 1.6, color: "rgba(255,255,255,0.6)", maxWidth: "52ch", margin: "clamp(1.5rem,3vw,2rem) 0 0" }}>
            Diseñamos, fabricamos e instalamos piping y spools certificados ASME y revestimientos anticorrosivos para la industria minera más exigente de Chile.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-actions-gap)", margin: "clamp(2rem,4vw,2.75rem) 0 0" }}>
            <a href="#contacto" onClick={(e) => { e.preventDefault(); onNav("contacto"); }} className="btn-kronos-primary">
              <span className="btn-kronos-primary__label">Agendar visita</span>
              <span className="btn-kronos-primary__arrow" aria-hidden="true">→</span>
            </a>
            <a href="#proyectos" onClick={(e) => { e.preventDefault(); onNav("proyectos"); }} className="btn-kronos-outline">
              <span className="btn-kronos-outline__fill" aria-hidden="true"></span>
              <span className="btn-kronos-outline__label">Ver proyectos</span>
            </a>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "clamp(1.25rem,3vw,2.5rem)", margin: "clamp(2.75rem,5vw,3.5rem) 0 0", flexWrap: "wrap" }}>
            <Stat value="+30.000" label="Spools fabricados" />
            <Divider />
            <Stat value="+70.000 m²" label="Revestidos" />
            <Divider />
            <Stat value="316" label="Días sin accidentes" />
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 20, padding: "0.9rem var(--site-gutter)", borderTop: "1px solid var(--border-on-dark-soft)", background: "rgba(5,38,80,0.5)" }}>
          <div style={{ ...INNER }}>
            <div className="kronos-footer">
              <span>Kronos Mining · Santiago, Chile</span>
              <span className="kronos-footer__dot" aria-hidden="true">●</span>
              <span>ISO 9001 / 14001 / 45001</span>
              <span className="kronos-footer__dot" aria-hidden="true">●</span>
              <span>Est. 2016</span>
            </div>
          </div>
        </div>
      </section>

      {/* ALIANZAS */}
      <section className="kronos-surface-paper" style={{ ...SECTION_PAD, background: "var(--surface-paper)" }}>
        <div style={INNER}>
          <TechLabelLight label="Alcance global — Alianzas" coord="ES · DE · CL" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.25rem", marginTop: "2rem" }}>
            {[
              { c: "ACE Coatings", t: "Tecnología en poliurea", o: "España", id: "Partner 01" },
              { c: "PM Piping", t: "Tecnología CLAD bimetálica", o: "Alemania", id: "Partner 02" },
              { c: "Kronos Mining", t: "Fabricación e instalación", o: "Chile", id: "Casa matriz" },
            ].map((a, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid var(--color-neutral-200)", borderRadius: "var(--radius-md)", padding: "1.5rem 1.5rem 1.65rem" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: "0.7rem" }}>{a.id}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-strong)" }}>{a.c}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", color: "var(--text-body)", marginTop: "0.35rem" }}>{a.t}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.06em", color: "var(--text-muted)", marginTop: "1rem" }}>{a.o}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* TechLabel sobre fondo claro */
function TechLabelLight({ label, coord }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
      <span style={{ color: "var(--color-accent)", fontSize: "10px", lineHeight: 1 }} aria-hidden="true">◆</span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--text-strong)" }}>{label}</span>
      <div style={{ flex: "0 0 60px", height: "1px", background: "var(--color-neutral-300)" }} aria-hidden="true" className="km-vdiv"></div>
      {coord ? <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.08em", color: "var(--text-muted)" }}>{coord}</span> : null}
    </div>
  );
}

Object.assign(window, { NAV, Header, HomeScreen, Badge, TechLabel, TechLabelLight, Stat, Divider, SECTION_PAD, INNER });
