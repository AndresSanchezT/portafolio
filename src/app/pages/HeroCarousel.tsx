import { useEffect, useState, useCallback } from "react";

/* ─── DATA ─── */
const CAROUSEL_SLIDES = [
  {
    id: 1,
    label: "E-commerce · Tienda de Moda",
    bg: "linear-gradient(135deg,#1a0f06 0%,#3d1f0a 50%,#1a0f06 100%)",
    accent: "#bf5220",
  },
  {
    id: 2,
    label: "Sistema de Reservas · Hotelería",
    bg: "linear-gradient(135deg,#06101a 0%,#0a2235 50%,#06101a 100%)",
    accent: "#3a8fc8",
  },
  {
    id: 3,
    label: "Dashboard · Gestión Operativa",
    bg: "linear-gradient(135deg,#0a0f06 0%,#1a2e10 50%,#0a0f06 100%)",
    accent: "#4e7060",
  },
  {
    id: 4,
    label: "Landing Page · Servicio Profesional",
    bg: "linear-gradient(135deg,#100a1a 0%,#251040 50%,#100a1a 100%)",
    accent: "#8b52c8",
  },
  {
    id: 5,
    label: "App Móvil · Android Nativa",
    bg: "linear-gradient(135deg,#1a100a 0%,#3d2510 50%,#1a100a 100%)",
    accent: "#c8973a",
  },
];

const IMAGE_SLIDES = [
  { src: "/carusel2.png", title: "Pastelerìa Online", tag: "E-commerce" },
  { src: "/carusel3.png", title: "Sistemas Administrables", tag: "Software a Medida" },
  { src: "/carusel4.png", title: "Sistema Bodegas", tag: "SaaS" },
  { src: "/carousel1.png", title: "Landing Profesional", tag: "Marketing Fotografìa" },
  { src: "/carusel5.png", title: "Sistema Sorteo", tag: "Web Administrable" },
  { src: "/carusel6.png", title: "Sistema Vendedores", tag: "App movil" },
];

/* ─── IMAGE CAROUSEL (controlado desde el padre) ─── */
function ImageCarousel({
  accent,
  currentIndex,
  onNavigate,
}: {
  accent: string;
  currentIndex: number;
  onNavigate: (idx: number, dir: "left" | "right") => void;
}) {
  const [displayed, setDisplayed] = useState(currentIndex);
  const [dir, setDir] = useState<"left" | "right">("right");
  const [transitioning, setTransitioning] = useState(false);

  // Reacciona cuando el padre cambia el índice
  useEffect(() => {
    if (currentIndex === displayed) return;
    const direction = currentIndex > displayed ? "right" : "left";
    setDir(direction);
    setTransitioning(true);
    const t = setTimeout(() => {
      setDisplayed(currentIndex);
      setTransitioning(false);
    }, 350);
    return () => clearTimeout(t);
  }, [currentIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const slide = IMAGE_SLIDES[displayed];

  const handlePrev = () => {
    const next = (currentIndex - 1 + IMAGE_SLIDES.length) % IMAGE_SLIDES.length;
    onNavigate(next, "left");
  };

  const handleNext = () => {
    const next = (currentIndex + 1) % IMAGE_SLIDES.length;
    onNavigate(next, "right");
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        background: "#0d0d0d",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Browser bar */}
      <div
        style={{
          height: 32,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          padding: "0 12px",
          gap: 6,
          flexShrink: 0,
          zIndex: 2,
        }}
      >
        {["#e05252", "#faaa00", "#0ccc55"].map((c, i) => (
          <div
            key={i}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: c,
              opacity: 0.8,
            }}
          />
        ))}
        <div
          style={{
            flex: 1,
            height: 16,
            background: "rgba(255,255,255,0.07)",
            borderRadius: 8,
            margin: "0 10px",
          }}
        />
      </div>

      {/* Image area */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: transitioning ? 0 : 1,
            transform: transitioning
              ? `translateX(${dir === "right" ? "30px" : "-30px"})`
              : "translateX(0)",
            transition: "opacity 0.35s ease, transform 0.35s ease",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(160deg,#111 0%,#1a1a1a 50%,#0d0d0d 100%)",
            }}
          />
          <img
            key={displayed}
            src={slide.src}
            alt={slide.title}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
              zIndex: 1,
              animation: "kenburns 5s ease-out forwards",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
              zIndex: 2,
            }}
          />
        </div>

        {/* Fallback mock */}
        <div style={{ position: "absolute", inset: 0, zIndex: -1, padding: "20px" }}>
          <div
            style={{
              width: "55%",
              height: 8,
              background: accent,
              opacity: 0.6,
              borderRadius: 4,
              marginBottom: 10,
            }}
          />
          <div
            style={{
              width: "80%",
              height: 5,
              background: "rgba(255,255,255,.12)",
              borderRadius: 3,
              marginBottom: 6,
            }}
          />
          <div
            style={{
              width: "65%",
              height: 5,
              background: "rgba(255,255,255,.08)",
              borderRadius: 3,
              marginBottom: 16,
            }}
          />
          <div style={{ display: "flex", gap: 8 }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 55,
                  background: "rgba(255,255,255,.04)",
                  borderRadius: 4,
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Caption */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            padding: "10px 14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-block",
                background: accent,
                color: "#fff",
                fontFamily: "'DM Mono', monospace",
                fontSize: 8,
                letterSpacing: "2px",
                textTransform: "uppercase",
                padding: "3px 8px",
                marginBottom: 4,
                opacity: transitioning ? 0 : 1,
                transition: "opacity 0.3s ease",
              }}
            >
              {slide.tag}
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 13,
                color: "#fff",
                fontWeight: 700,
                opacity: transitioning ? 0 : 1,
                transition: "opacity 0.3s ease",
              }}
            >
              {slide.title}
            </div>
          </div>
          <div style={{ display: "flex", gap: 5 }}>
            {IMAGE_SLIDES.map((_, i) => (
              <div
                key={i}
                onClick={() => onNavigate(i, i > currentIndex ? "right" : "left")}
                style={{
                  width: i === currentIndex ? 20 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: i === currentIndex ? accent : "rgba(255,255,255,0.3)",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </div>
        </div>

        {/* Arrows */}
        {[
          { fn: handlePrev, side: "left", icon: "‹" },
          { fn: handleNext, side: "right", icon: "›" },
        ].map(({ fn, side, icon }) => (
          <button
            key={side}
            onClick={fn}
            style={{
              position: "absolute",
              [side]: 10,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.5)",
              border: `1px solid ${accent}55`,
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              backdropFilter: "blur(4px)",
              transition: "background 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = accent + "cc";
              e.currentTarget.style.borderColor = accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0,0,0,0.5)";
              e.currentTarget.style.borderColor = accent + "55";
            }}
          >
            {icon}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN HERO ─── */
export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  // UN SOLO índice controla ambos carruseles
  const goTo = useCallback(
    (idx: number) => {
      if (animating) return;
      setAnimating(true);
      setActive(idx);
      setTimeout(() => setAnimating(false), 600);
    },
    [animating],
  );

  // UN SOLO intervalo
  useEffect(() => {
    const t = setInterval(
      () => goTo((active + 1) % CAROUSEL_SLIDES.length),
      4200,
    );
    return () => clearInterval(t);
  }, [active, goTo]);

  const slide = CAROUSEL_SLIDES[active];

  // Navegación manual desde ImageCarousel (flechas/dots internos)
  const handleImageNavigate = useCallback(
    (idx: number, _dir: "left" | "right") => {
      goTo(idx % CAROUSEL_SLIDES.length);
    },
    [goTo],
  );

  return (
    <section
      id="inicio"
      style={{
        minHeight: "100vh",
        background: "var(--dark-bg)",
        display: "flex",
        alignItems: "center",
        padding:
          "clamp(80px, 12vw, 100px) clamp(20px, 6vw, 60px) clamp(40px, 6vw, 60px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          background: `radial-gradient(circle, ${slide.accent}22 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          transition: "background 1s ease",
          pointerEvents: "none",
        }}
      />
      {/* Grid lines */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,.015) 0px, rgba(255,255,255,.015) 1px, transparent 1px, transparent 80px)`,
          pointerEvents: "none",
        }}
      />

      <div className="hero-inner">
        {/* ── Left text ── */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(255,255,255,.05)",
              border: "1px solid rgba(255,255,255,.1)",
              borderLeft: `3px solid ${slide.accent}`,
              padding: "6px 16px",
              marginBottom: 28,
              fontFamily: "'DM Mono',monospace",
              fontSize: 10,
              letterSpacing: "3px",
              color: "rgba(255,255,255,.5)",
              textTransform: "uppercase",
              transition: "border-left-color 0.6s",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: slide.accent,
                animation: "pulse 2s infinite",
                flexShrink: 0,
                transition: "background .6s",
              }}
            />
            Disponible para nuevos proyectos
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(42px, 6.5vw, 88px)",
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-3px",
              color: "#fff",
              marginBottom: 28,
            }}
          >
            Páginas web
            <br />
            <em
              style={{
                color: slide.accent,
                transition: "color .6s",
                fontStyle: "italic",
              }}
            >
              que venden
            </em>
            <br />
            por ti.
          </h1>

          <p
            style={{
              fontSize: "clamp(16px, 2vw, 19px)",
              fontStyle: "italic",
              lineHeight: 1.75,
              color: "rgba(255,255,255,.55)",
              maxWidth: 460,
              marginBottom: 36,
            }}
          >
            Construyo presencias digitales que generan confianza, atraen
            clientes y automatizan procesos — para que tu negocio crezca
            mientras duermes.
          </p>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              marginBottom: 48,
            }}
          >
            <a
              href="#proyectos"
              style={{
                background: slide.accent,
                color: "#fff",
                padding: "14px 32px",
                fontFamily: "'DM Mono',monospace",
                fontSize: 10,
                letterSpacing: "2px",
                textTransform: "uppercase",
                textDecoration: "none",
                border: `2px solid ${slide.accent}`,
                transition: "all .3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = slide.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = slide.accent;
                e.currentTarget.style.color = "#fff";
              }}
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              style={{
                background: "transparent",
                color: "rgba(255,255,255,.7)",
                padding: "14px 32px",
                fontFamily: "'DM Mono',monospace",
                fontSize: 10,
                letterSpacing: "2px",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "2px solid rgba(255,255,255,.2)",
                transition: "border-color .3s, color .3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,.6)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,.2)";
                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
              }}
            >
              Contáctame
            </a>
          </div>

          {/* Slide indicators */}
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {CAROUSEL_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  width: i === active ? 28 : 8,
                  height: 8,
                  background:
                    i === active ? slide.accent : "rgba(255,255,255,.2)",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: 4,
                  transition: "all .4s",
                  padding: 0,
                }}
              />
            ))}
            <span
              style={{
                fontFamily: "'DM Mono',monospace",
                fontSize: 10,
                color: "rgba(255,255,255,.3)",
                letterSpacing: "2px",
                marginLeft: 8,
              }}
            >
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(CAROUSEL_SLIDES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* ── Right — mockscreen ── */}
        <div
          className="hero-mockscreen"
          style={{
            position: "relative",
            opacity: animating ? 0 : 1,
            transform: animating
              ? "translateX(20px) scale(.98)"
              : "translateX(0) scale(1)",
            transition: "opacity .5s, transform .5s",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -20,
              background: `radial-gradient(ellipse at center, ${slide.accent}30 0%, transparent 70%)`,
              filter: "blur(30px)",
              transition: "background 0.6s",
            }}
          />
          <div
            style={{
              position: "relative",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: `0 40px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.05)`,
              aspectRatio: "16/10",
            }}
          >
            {/* ✅ Pasa currentIndex y onNavigate */}
            <ImageCarousel
              accent={slide.accent}
              currentIndex={active}
              onNavigate={handleImageNavigate}
            />
          </div>
          <div
            style={{
              textAlign: "center",
              marginTop: 14,
              fontFamily: "'DM Mono',monospace",
              fontSize: 10,
              color: "rgba(255,255,255,.3)",
              letterSpacing: "2px",
            }}
          >
            {slide.label}
          </div>
        </div>
      </div>

      <style>{`
        .hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .hero-mockscreen {
            max-width: 560px;
            width: 100%;
            margin: 0 auto;
          }
        }
        @media (max-width: 520px) {
          .hero-mockscreen {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}