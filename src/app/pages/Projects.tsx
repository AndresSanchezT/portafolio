const PROJECTS = [
  {
    id: 1,
    img: "/proyecto1.png",
    // link: "https://tu-proyecto.com",
    title: "Sistema PURI",
    type: "Plataforma Integral Web + Móvil",
    accent: "#bf5220",
    bg: "linear-gradient(135deg,#1a0f06,#3a1e08)",
    challenge:
      "El cliente gestionaba pedidos, visitas y productos en hojas de cálculo. Perdía tiempo, cometía errores y no tenía visibilidad en tiempo real de su operación.",
    solution:
      "Desarrollé una API REST segura con Spring Boot + JWT, un dashboard administrativo en Angular 21 y una app Android nativa en Kotlin para que los vendedores registren visitas y pedidos desde su celular.",
    results: [
      "Reducción del 70% en errores de stock",
      "Control operativo en tiempo real",
      "App móvil utilizada por todo el equipo de ventas",
      "Boletas personalizas",
    ],
  },
  {
    id: 2,
    img: "/yony.png",
    link: "https://sites.google.com/view/yonny-granda-fotografo/",
    title: "Portafolio Profesional de Fotógrafo",
    type: "Landing Page · MVC",
    accent: "#3a8fc8",
    bg: "linear-gradient(135deg,#061018,#0d2030)",
    challenge:
      "El fotógrafo compartía su trabajo por WhatsApp e Instagram, sin una presencia profesional propia. Perdía clientes potenciales porque no transmitía confianza ni tenía dónde mostrar su portafolio, precios o forma de contacto.",
    solution:
      "Landing page profesional con galería visual organizada por categorías, sección de servicios y precios, formulario de contacto directo y diseño que refleja su estilo artístico personal.",
    results: [
      "Presencia digital profesional desde el día 1",
      "Clientes llegan con referencia clara de precios y servicios",
      "Consultas de trabajo aumentaron por canal directo",
    ],
  },
  {
    id: 3,
    img: "/lamora.png",
    link: "https://lamorapasteleria.com/",
    title: "Tienda de Pastelería y Cafetería Online",
    type: "E-commerce · Java + JSP",
    accent: "#8b52c8",
    bg: "linear-gradient(135deg,#0e0618,#1e103a)",
    challenge:
      "La pastelería luego de incorporar delivery y ventas online tomaba pedidos por WhatsApp y llamadas, lo que generaba confusión, pedidos perdidos y pagos sin confirmar. No tenían forma de mostrar su catálogo completo ni gestionar los pedidos sin caos manual.",
    solution:
      "E-commerce a medida con catálogo visual de productos, carrito de compras, sistema de pedidos con confirmación automática, control de stock en tiempo real y panel administrativo para gestionar todo desde un solo lugar.",
    results: [
      "Pedidos organizados y sin pérdidas desde el primer mes",
      "Catálogo online disponible las 24 horas",
      "Dueñas dedican menos tiempo a coordinar y más a producir",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="proyectos"
      style={{
        padding: "clamp(60px, 10vw, 110px) clamp(20px, 6vw, 60px)",
        background: "var(--dark-bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,.012) 0px, rgba(255,255,255,.012) 1px, transparent 1px, transparent 100px)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className="reveal"
          style={{
            fontFamily: "'DM Mono',monospace",
            fontSize: 10,
            letterSpacing: "4px",
            color: "var(--rust)",
            textTransform: "uppercase",
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          Trabajo selecto
          <span
            style={{
              width: 50,
              height: 1,
              background: "var(--rust)",
              display: "inline-block",
            }}
          />
        </div>
        <h2
          className="reveal"
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(32px,4.5vw,56px)",
            fontWeight: 900,
            letterSpacing: "-2px",
            lineHeight: 1,
            color: "#fff",
            marginBottom: "clamp(32px, 5vw, 60px)",
          }}
        >
          Proyectos <em style={{ color: "var(--rust)" }}>realizados</em>
        </h2>

        {PROJECTS.map((p) => (
          <div
            key={p.id}
            className="reveal project-row"
            style={{
              padding: "clamp(32px, 5vw, 56px) 0",
              borderBottom: "1px solid rgba(255,255,255,.07)",
            }}
          >
            {/* Text */}
            <div className="project-text">
              <div
                style={{
                  fontFamily: "'DM Mono',monospace",
                  fontSize: 10,
                  letterSpacing: "3px",
                  color: p.accent,
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                {p.type}
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(24px, 3vw, 32px)",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "-1px",
                  marginBottom: 24,
                }}
              >
                {p.title}
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  marginBottom: 24,
                }}
              >
                {[
                  { label: "El desafío", text: p.challenge, icon: "◇" },
                  { label: "La solución", text: p.solution, icon: "◈" },
                ].map(({ label, text, icon }) => (
                  <div
                    key={label}
                    style={{
                      borderLeft: `2px solid ${p.accent}`,
                      paddingLeft: 16,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'DM Mono',monospace",
                        fontSize: 9,
                        letterSpacing: "2px",
                        color: p.accent,
                        textTransform: "uppercase",
                        marginBottom: 6,
                      }}
                    >
                      {icon} {label}
                    </div>
                    <p
                      style={{
                        fontSize: "clamp(14px, 1.5vw, 16px)",
                        lineHeight: 1.75,
                        color: "rgba(255,255,255,.5)",
                      }}
                    >
                      {text}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    fontFamily: "'DM Mono',monospace",
                    fontSize: 9,
                    letterSpacing: "2px",
                    color: p.accent,
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  ✦ Resultados
                </div>

                {p.results.map((r, j) => (
                  <div
                    key={j}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "6px 0",
                      borderBottom: "1px solid rgba(255,255,255,.05)",
                      fontSize: "clamp(13px, 1.4vw, 15px)",
                      color: "rgba(255,255,255,.65)",
                    }}
                  >
                    <span style={{ color: p.accent, fontSize: 10 }}>—</span>
                    {r}
                  </div>
                ))}
              </div>
            </div>

            {/* Image + button */}
            <div className="project-media">
              <div
                style={{
                  aspectRatio: "16/10",
                  borderRadius: 6,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,.08)",
                  boxShadow: `0 30px 60px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.04)`,
                  position: "relative",
                  background: p.bg,
                }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top center",
                    display: "block",
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ver-web-btn"
                  style={{
                    ["--accent" as string]: p.accent,
                  }}
                >
                  Ver web
                  <span style={{ fontSize: 14 }}>→</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .project-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        .ver-web-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          align-self: flex-start;
          background: transparent;
          color: var(--accent);
          border: 1px solid color-mix(in srgb, var(--accent) 33%, transparent);
          padding: 10px 22px;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }

        .ver-web-btn:hover {
          background: var(--accent);
          color: #fff;
          border-color: var(--accent);
        }

        .project-media {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .project-row {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .project-media {
            order: -1;
          }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .project-row {
            gap: 24px;
          }
        }
      `}</style>
    </section>
  );
}
