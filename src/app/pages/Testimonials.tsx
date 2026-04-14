import { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    name: "Carlos Mendoza",
    biz: "Distribuidora Mendoza SAC",
    text: "Andres transformó cómo trabajamos. Antes perdíamos horas en papeles; ahora todo está en el sistema y podemos ver los pedidos desde el celular. Definitivamente lo recomiendo.",
    stars: 5,
    initial: "M",
    color: "#bf5220",
  },
  {
    name: "Lucía Torres",
    biz: "Hotel Villa del Sol",
    text: "Nunca pensé que una página web podría traerme más clientes. Desde que Andres rediseñó nuestra presencia online, las reservas aumentaron notablemente. Es ordenado, creativo y muy profesional.",
    stars: 5,
    initial: "L",
    color: "#3a8fc8",
  },
  {
    name: "Diego Paredes",
    biz: "Boutique Paredes",
    text: "Mi tienda online es exactamente lo que imaginé. Andres escuchó cada detalle, propuso mejoras que no había pensado y el resultado final superó mis expectativas. El proceso fue muy fluido.",
    stars: 5,
    initial: "D",
    color: "#8b52c8",
  },
  {
    name: "Mariana Quispe",
    biz: "MQ Consulting",
    text: "Necesitaba un sistema para gestionar mis clientes y contratos. Andres lo entendió rápido y entregó algo realmente bien hecho. El dashboard es claro, rápido y fácil de usar.",
    stars: 5,
    initial: "Q",
    color: "#4e7060",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setActive((a) => (a + 1) % TESTIMONIALS.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <section
      id="testimonios"
      style={{
        padding: "clamp(60px, 10vw, 110px) clamp(20px, 6vw, 60px)",
        background: "var(--cream)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative quote */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          fontFamily: "'Playfair Display',serif",
          fontSize: "clamp(160px, 28vw, 320px)",
          fontWeight: 900,
          color: "transparent",
          WebkitTextStroke: "1px rgba(192,82,42,.05)",
          lineHeight: 1,
          pointerEvents: "none",
          userSelect: "none",
          whiteSpace: "nowrap",
        }}
      >
        "
      </div>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Label */}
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
          Testimonios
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
            color: "var(--ink)",
            marginBottom: "clamp(32px, 5vw, 56px)",
          }}
        >
          Lo que dicen <em style={{ color: "var(--rust)" }}>mis clientes</em>
        </h2>

        {/* Grid: desktop = big card + 2 mini | mobile = solo big card */}
        <div className="testimonials-grid" style={{ marginBottom: 24 }}>
          {/* Big card */}
          <div className="testimonial-featured">
            <div
              style={{
                position: "absolute",
                top: 20,
                right: 28,
                fontFamily: "'Playfair Display',serif",
                fontSize: 80,
                fontWeight: 900,
                color: t.color,
                opacity: 0.15,
                lineHeight: 1,
              }}
            >
              "
            </div>

            <div style={{ marginBottom: 20 }}>
              {Array.from({ length: t.stars }).map((_, i) => (
                <span key={i} style={{ color: t.color, fontSize: 16 }}>
                  ★
                </span>
              ))}
            </div>

            <p
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(17px, 2.2vw, 22px)",
                fontStyle: "italic",
                lineHeight: 1.7,
                color: "rgba(255,255,255,.8)",
                marginBottom: 32,
                position: "relative",
                zIndex: 1,
              }}
            >
              "{t.text}"
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: t.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Playfair Display',serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#fff",
                  flexShrink: 0,
                }}
              >
                {t.initial}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 17,
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Mono',monospace",
                    fontSize: 10,
                    color: "rgba(255,255,255,.35)",
                    letterSpacing: "1px",
                  }}
                >
                  {t.biz}
                </div>
              </div>
            </div>
          </div>

          {/* Mini cards — ocultas en mobile */}
          {TESTIMONIALS.filter((_, i) => i !== active)
            .slice(0, 2)
            .map((mini, i) => (
              <div
                key={i}
                className="testimonial-mini"
                onClick={() => setActive(TESTIMONIALS.indexOf(mini))}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--rust)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--light)")
                }
              >
                <div style={{ marginBottom: 8 }}>
                  {Array.from({ length: mini.stars }).map((_, j) => (
                    <span key={j} style={{ color: mini.color, fontSize: 12 }}>
                      ★
                    </span>
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 15,
                    fontStyle: "italic",
                    lineHeight: 1.6,
                    color: "var(--dust)",
                    marginBottom: 14,
                  }}
                >
                  "{mini.text.slice(0, 90)}…"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: mini.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Playfair Display',serif",
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    {mini.initial}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Playfair Display',serif",
                        fontSize: 14,
                        fontWeight: 700,
                        color: "var(--ink)",
                      }}
                    >
                      {mini.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "'DM Mono',monospace",
                        fontSize: 9,
                        color: "var(--dust)",
                        letterSpacing: "1px",
                      }}
                    >
                      {mini.biz}
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            marginTop: 16,
          }}
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? 24 : 8,
                height: 8,
                background: i === active ? "var(--rust)" : "var(--light)",
                border: "none",
                cursor: "pointer",
                borderRadius: 4,
                transition: "all .3s",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        .testimonials-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto auto;
          gap: 2px;
        }

        .testimonial-featured {
          background: var(--ink);
          padding: clamp(28px, 4vw, 48px);
          grid-row: 1 / 3;
          position: relative;
          overflow: hidden;
        }

        .testimonial-mini {
          background: var(--paper);
          border: 1px solid var(--light);
          padding: 28px;
          cursor: pointer;
          transition: border-color .3s;
        }

        /* Mobile: solo big card, full width */
        @media (max-width: 640px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
          }

          .testimonial-featured {
            grid-row: auto;
          }

          .testimonial-mini {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
