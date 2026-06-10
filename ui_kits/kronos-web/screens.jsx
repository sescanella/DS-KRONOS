/* =========================================================================
   Kronos Mining — Web UI Kit · Servicios / Proyectos / Contacto
   ========================================================================= */
const { Badge, TechLabel, Stat, Divider, SECTION_PAD, INNER } = window;

/* ============================ SERVICIOS ============================ */
function ServiciosScreen({ onNav }) {
  const services = [
    { id: "Servicio 01", t: "Piping & Spools ASME", d: "Fabricación e instalación de líneas de proceso certificadas ASME B31.3 para faenas mineras y plantas industriales.", tags: ["ASME B31.3", "CLAD bimetálica", "PM Piping"], m: "+30.000 spools" },
    { id: "Servicio 02", t: "Revestimientos anticorrosivos", d: "Protección de alta resistencia con tecnología en poliurea ACE Coatings para estanques, canaletas y estructuras.", tags: ["Poliurea", "ACE Coatings", "Anticorrosivo"], m: "+70.000 m²" },
  ];
  return (
    <div className="kronos-surface-dark" style={{ background: "var(--surface-dark)", position: "relative", overflow: "hidden" }}>
      <div className="kronos-blueprint" aria-hidden="true"></div>
      <section style={{ ...SECTION_PAD, position: "relative", zIndex: 20 }}>
        <div style={INNER}>
          <TechLabel label="Servicios — Sistemas" coord="ASME · ISO · CL" />
          <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(2rem,5vw,3.5rem)", lineHeight: 0.98, letterSpacing: "-0.02em", textTransform: "uppercase", color: "#fff", margin: "1.5rem 0 0", maxWidth: "18ch" }}>
            Dos líneas, un mismo <span style={{ color: "var(--color-accent)" }}>estándar.</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "1.25rem", marginTop: "3rem" }}>
            {services.map((s, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-on-dark-soft)", borderRadius: "var(--radius-md)", padding: "1.75rem 1.85rem 2rem", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-accent)" }}>{s.id}</span>
                  <span style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "1.5rem", color: "#fff", letterSpacing: "-0.02em" }}>{s.m}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "1.5rem", fontWeight: 700, color: "#fff", margin: "1.1rem 0 0", lineHeight: 1.15 }}>{s.t}</h3>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", lineHeight: 1.6, color: "rgba(255,255,255,0.55)", margin: "0.75rem 0 1.4rem", flex: 1 }}>{s.d}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.5rem" }}>
                  {s.tags.map((t, j) => <Badge key={j} tone="outline">{t}</Badge>)}
                </div>
                <a href="#proyectos" onClick={(e) => { e.preventDefault(); onNav("proyectos"); }} className="btn-kronos-outline" style={{ alignSelf: "flex-start" }}>
                  <span className="btn-kronos-outline__fill" aria-hidden="true"></span>
                  <span className="btn-kronos-outline__label">Ver alcance</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================ PROYECTOS ============================ */
function ProyectosScreen({ onNav }) {
  const [filter, setFilter] = React.useState("Todos");
  const filters = ["Todos", "Piping", "Revestimientos"];
  const projects = [
    { code: "Proyecto N.º 047", t: "Spools certificados ASME B31.3", m: "Lampa, RM · Completado 2024", cat: "Piping", tags: ["Piping", "ASME"], hue: "210" },
    { code: "Proyecto N.º 052", t: "Revestimiento en poliurea de estanques", m: "Antofagasta · En ejecución", cat: "Revestimientos", tags: ["Revestimientos", "ACE"], hue: "24" },
    { code: "Proyecto N.º 039", t: "Piping CLAD bimetálico planta concentradora", m: "Calama · Completado 2023", cat: "Piping", tags: ["Piping", "CLAD"], hue: "210" },
    { code: "Proyecto N.º 041", t: "Protección anticorrosiva de canaletas", m: "Los Andes · Completado 2023", cat: "Revestimientos", tags: ["Revestimientos", "70.000 m²"], hue: "24" },
  ];
  const shown = filter === "Todos" ? projects : projects.filter((p) => p.cat === filter);
  return (
    <div className="kronos-surface-paper" style={{ background: "var(--surface-paper)" }}>
      <section style={{ ...SECTION_PAD }}>
        <div style={INNER}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <span style={{ color: "var(--color-accent)", fontSize: "10px" }} aria-hidden="true">◆</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--text-strong)" }}>Catálogo técnico — Proyectos</span>
          </div>
          <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(2rem,5vw,3.5rem)", lineHeight: 0.98, letterSpacing: "-0.02em", textTransform: "uppercase", color: "var(--text-strong)", margin: "1.5rem 0 0" }}>
            Obras que <span style={{ color: "var(--color-accent)" }}>operan.</span>
          </h2>
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "2rem", flexWrap: "wrap" }}>
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", padding: "0.55em 1em", borderRadius: "var(--radius-sm)", cursor: "pointer",
                  border: filter === f ? "1px solid var(--color-accent)" : "1px solid var(--color-neutral-300)",
                  background: filter === f ? "var(--color-accent)" : "transparent",
                  color: filter === f ? "#fff" : "var(--text-muted)", transition: "all var(--dur-base) var(--ease-out)" }}>
                {f}
              </button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "1.25rem", marginTop: "1.75rem" }}>
            {shown.map((p, i) => (
              <article key={i} style={{ background: "#fff", border: "1px solid var(--color-neutral-200)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
                <div style={{ aspectRatio: "16/10", background: `linear-gradient(160deg, hsl(${p.hue} 60% 28%), hsl(${p.hue} 70% 14%))`, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "28px 28px" }}></div>
                  <span style={{ position: "absolute", left: "12px", bottom: "12px" }}><Badge tone="solid">{p.cat}</Badge></span>
                </div>
                <div style={{ padding: "1.15rem 1.25rem 1.35rem" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: "0.5rem" }}>{p.code}</div>
                  <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "1.05rem", fontWeight: 700, color: "var(--text-strong)", margin: "0 0 0.5rem", lineHeight: 1.25 }}>{p.t}</h3>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)" }}>{p.m}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

window.ServiciosScreen = ServiciosScreen;
window.ProyectosScreen = ProyectosScreen;
