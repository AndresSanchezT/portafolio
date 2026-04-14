import { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/reveal.hook";

/* ─── Hook contador animado ─── */
function useCountUp(target: number, duration = 1800, suffix = "") {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutQuart para que desacelere al final
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref, suffix };
}

/* ─── Stat item ─── */
function StatItem({
  num,
  label,
  suffix = "",
  prefix = "",
}: {
  num: number;
  label: string;
  suffix?: string;
  prefix?: string;
}) {
  const { count, ref } = useCountUp(num, 1800);

  return (
    <div ref={ref}>
      <div
        style={{
          fontFamily: "'Playfair Display',serif",
          fontSize: "clamp(32px, 4vw, 42px)",
          fontWeight: 900,
          color: "var(--rust)",
          lineHeight: 1,
        }}
      >
        {prefix}
        {count}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: "'DM Mono',monospace",
          fontSize: 9,
          letterSpacing: "2px",
          color: "var(--dust)",
          textTransform: "uppercase",
          marginTop: 4,
        }}
      >
        {label}
      </div>
    </div>
  );
}

/* ─── ABOUT ─── */
export default function About() {
  useReveal();

  return (
    <section
      id="sobre-mi"
      style={{
        padding: "clamp(60px, 10vw, 110px) clamp(20px, 6vw, 60px)",
        background: "var(--paper)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Big decorative initial */}
      <div
        style={{
          position: "absolute",
          right: -40,
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "'Playfair Display',serif",
          fontSize: "clamp(200px, 40vw, 500px)",
          fontWeight: 900,
          color: "transparent",
          WebkitTextStroke: "1px rgba(192,82,42,0.05)",
          lineHeight: 1,
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        S
      </div>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="about-grid">
          {/* Photo column */}
          <div className="reveal-left photo-col">
            <div className="photo-frame">
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 42,
                    color: "rgba(255,255,255,.4)",
                    fontWeight: 900,
                  }}
                >
                  A
                </div>
                <img
                  src="/img1.jpeg"
                  alt="Andres Sánchez"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                  }}
                />
              </div>
            </div>
            {/* Accent tag */}
            <div
              style={{
                position: "absolute",
                bottom: -20,
                right: -20,
                background: "var(--rust)",
                color: "#fff",
                padding: "14px 20px",
                fontFamily: "'Playfair Display',serif",
                fontSize: 14,
                fontStyle: "italic",
                boxShadow: "4px 4px 0 rgba(0,0,0,.2)",
                zIndex: 2,
              }}
            >
              3+ años de experiencia
            </div>
          </div>

          {/* Text column */}
          <div className="reveal-right text-col">
            <div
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
              <span>Sobre mí</span>
              <span
                style={{
                  width: 50,
                  height: 1,
                  background: "var(--rust)",
                  display: "block",
                }}
              />
            </div>

            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(34px,4.5vw,58px)",
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: "-2px",
                color: "var(--ink)",
                marginBottom: 28,
              }}
            >
              Andres
              <br />
              <em style={{ color: "var(--rust)" }}>Sánchez</em>
            </h2>

            <p
              style={{
                fontSize: "clamp(16px, 2vw, 20px)",
                fontStyle: "italic",
                lineHeight: 1.75,
                color: "var(--dust)",
                marginBottom: 20,
              }}
            >
              Soy desarrollador web y de software con{" "}
              <strong style={{ color: "var(--ink)", fontStyle: "normal" }}>
                más de 3 años de experiencia
              </strong>{" "}
              construyendo sistemas que realmente funcionan para los negocios.
            </p>
            <p
              style={{
                fontSize: "clamp(15px, 1.8vw, 18px)",
                lineHeight: 1.8,
                color: "var(--dust)",
                marginBottom: 20,
              }}
            >
              No solo escribo código —{" "}
              <strong style={{ color: "var(--ink)" }}>
                entiendo tu negocio
              </strong>
              , identifico lo que necesita y lo construyo con un diseño que te
              representa. Cada proyecto es único porque cada cliente es único.
            </p>
            <p
              style={{
                fontSize: "clamp(15px, 1.8vw, 18px)",
                lineHeight: 1.8,
                color: "var(--dust)",
                marginBottom: 36,
              }}
            >
              Trabajo con{" "}
              <strong style={{ color: "var(--rust)" }}>
                dedicación, orden y creatividad
              </strong>
              . Me importa el resultado final tanto como a ti. Cuando entrego un
              proyecto, sabes que está bien hecho.
            </p>

            {/* ─── Stats con contador animado ─── */}
            <div
              style={{
                display: "flex",
                gap: "clamp(20px, 4vw, 36px)",
                flexWrap: "wrap",
                marginBottom: 36,
              }}
            >
              <StatItem num={3} suffix="+" label="Años de experiencia" />
              <StatItem num={10} suffix="+" label="Proyectos entregados" />
              <StatItem num={100} suffix="%" label="Compromiso" />
            </div>

            <a
              href="#contacto"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "var(--ink)",
                color: "var(--paper)",
                padding: "14px 32px",
                fontFamily: "'DM Mono',monospace",
                fontSize: 10,
                letterSpacing: "2px",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "2px solid var(--ink)",
                transition: "all .3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--rust)";
                e.currentTarget.style.borderColor = "var(--rust)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--ink)";
                e.currentTarget.style.borderColor = "var(--ink)";
              }}
            >
              Trabajemos juntos →
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 80px;
          align-items: center;
        }
        .photo-col { position: relative; }
        .photo-frame {
          width: 100%;
          aspect-ratio: 3/4;
          max-width: 360px;
          background: linear-gradient(160deg, #2e1e0a, #4a2e10);
          position: relative;
          overflow: hidden;
          box-shadow: 12px 12px 0 var(--light);
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr 1.3fr; gap: 40px; }
          .photo-frame { max-width: 280px; }
        }
        @media (max-width: 640px) {
          .about-grid { grid-template-columns: 1fr; gap: 60px; }
          .photo-col { display: flex; justify-content: center; }
          .photo-frame { max-width: 260px; width: 100%; }
          .text-col { text-align: left; }
        }
      `}</style>
    </section>
  );
}
