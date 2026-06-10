/* =========================================================================
   Kronos Mining — Web UI Kit · Contacto (form interactivo)
   ========================================================================= */
const { Badge: KBadge, TechLabel: KTechLabel, SECTION_PAD: KPAD, INNER: KINNER } = window;

function Input({ label, id, multiline, hint, value, onChange, placeholder }) {
  const [focus, setFocus] = React.useState(false);
  const field = {
    width: "100%", fontFamily: "var(--font-sans)", fontSize: "0.95rem", color: "#fff",
    background: focus ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.03)",
    border: "1px solid " + (focus ? "var(--color-accent)" : "var(--border-on-dark)"),
    borderRadius: "var(--radius-sm)", padding: "0.8rem 0.9rem", outline: "none", boxSizing: "border-box",
    transition: "all var(--dur-base) var(--ease-out)", resize: multiline ? "vertical" : undefined,
  };
  return (
    <label htmlFor={id} style={{ display: "block" }}>
      <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-on-dark-meta)", marginBottom: "0.55rem" }}>{label}</span>
      {multiline
        ? <textarea id={id} rows={4} style={field} value={value} onChange={onChange} placeholder={placeholder} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />
        : <input id={id} style={field} value={value} onChange={onChange} placeholder={placeholder} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />}
      {hint ? <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-on-dark-footer)", marginTop: "0.45rem", letterSpacing: "0.04em" }}>{hint}</span> : null}
    </label>
  );
}

function ContactoScreen() {
  const [form, setForm] = React.useState({ empresa: "", email: "", msg: "" });
  const [sent, setSent] = React.useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const ready = form.empresa && form.email;

  return (
    <div style={{ position: "relative", overflow: "hidden", background: "radial-gradient(120% 100% at 20% 0%, #0A4C95 0%, #083A75 35%, #052650 72%)", minHeight: "calc(100vh - var(--header-height))" }}>
      <div className="kronos-blueprint" aria-hidden="true"></div>
      <section style={{ ...KPAD, position: "relative", zIndex: 20 }}>
        <div style={{ ...KINNER, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "clamp(2rem,5vw,4.5rem)", alignItems: "start" }} className="km-contact-grid">
          <div>
            <KTechLabel label="Sistema 05 — Contacto" coord="-33.45°S / -70.66°W" />
            <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(2.2rem,5.5vw,4.2rem)", lineHeight: 0.95, letterSpacing: "-0.02em", textTransform: "uppercase", color: "#fff", margin: "1.5rem 0 0", maxWidth: "13ch" }}>
              Hablemos de tu <span style={{ color: "var(--color-accent)" }}>faena.</span>
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(1rem,1.15vw,1.2rem)", lineHeight: 1.6, color: "rgba(255,255,255,0.6)", maxWidth: "44ch", margin: "1.5rem 0 0" }}>
              Coordina una visita técnica a nuestra planta en Santiago o cuéntanos el alcance del proyecto. Respondemos en menos de 24 horas hábiles.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginTop: "2.5rem" }}>
              {[["Planta", "Santiago, Región Metropolitana, Chile"], ["Certificaciones", "ISO 9001 / 14001 / 45001"], ["Desde", "2016 · +610 proyectos realizados"]].map((r, i) => (
                <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-on-dark-meta)", width: "120px", flex: "0 0 120px" }}>{r[0]}</span>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", color: "rgba(255,255,255,0.85)" }}>{r[1]}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "rgba(5,38,80,0.45)", border: "1px solid var(--border-on-dark-soft)", borderRadius: "var(--radius-md)", padding: "clamp(1.5rem,3vw,2.25rem)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "2.5rem 1rem" }}>
                <div style={{ fontSize: "10px" }}><KBadge tone="accent" dot>Recibido</KBadge></div>
                <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "1.6rem", textTransform: "uppercase", letterSpacing: "-0.01em", color: "#fff", margin: "1.25rem 0 0.5rem" }}>Solicitud enviada</h3>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", color: "rgba(255,255,255,0.6)", margin: 0 }}>Te contactaremos a {form.email}.</p>
                <button onClick={() => { setSent(false); setForm({ empresa: "", email: "", msg: "" }); }} className="btn-kronos-outline" style={{ marginTop: "1.75rem" }}>
                  <span className="btn-kronos-outline__fill" aria-hidden="true"></span>
                  <span className="btn-kronos-outline__label">Nueva solicitud</span>
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <Input id="empresa" label="Empresa / Faena" placeholder="Ej. Minera Los Pelambres" value={form.empresa} onChange={set("empresa")} />
                <Input id="email" label="Email corporativo" placeholder="nombre@empresa.cl" value={form.email} onChange={set("email")} />
                <Input id="msg" label="Mensaje" multiline hint="Cuéntanos el alcance del proyecto" placeholder="Necesitamos spools ASME para…" value={form.msg} onChange={set("msg")} />
                <button onClick={() => ready && setSent(true)} className="btn-kronos-primary" disabled={!ready}
                  style={{ justifyContent: "center", opacity: ready ? 1 : 0.5, cursor: ready ? "pointer" : "not-allowed", animation: ready ? undefined : "none" }}>
                  <span className="btn-kronos-primary__label">Enviar solicitud</span>
                  <span className="btn-kronos-primary__arrow" aria-hidden="true">→</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

window.ContactoScreen = ContactoScreen;
