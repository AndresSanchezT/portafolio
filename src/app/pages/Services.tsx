const SERVICES = [
  {
    img: "/icono1.png",
    title: "E-commerce",
    desc: "Tiendas online completas con catálogo, stock y checkout.",
  },
  {
    img: "/icono2.png",
    title: "Landing Pages",
    desc: "Páginas de conversión diseñadas para captar clientes.",
  },
  {
    img: "/icono3.png",
    title: "Pasarela de Pagos",
    desc: "Integración con Yape, Plin, tarjetas y más.",
  },
  {
    img: "/icono4.png",
    title: "Carrito de Compras",
    desc: "Experiencia de compra fluida y sin fricción.",
  },
  {
    img: "/icono5.png",
    title: "Software a Medida",
    desc: "Sistemas diseñados exactamente para tu proceso.",
  },
  {
    img: "/icono6.png",
    title: "Dashboard de Gestión",
    desc: "Paneles administrativos con datos en tiempo real.",
  },
  {
    img: "/icono7.png",
    title: "Apps Móviles",
    desc: "Aplicaciones Android nativas con Kotlin.",
  },
  {
    img: "/icono8.png",
    title: "Sistemas Administrables",
    desc: "Backends con roles, permisos y gestión completa.",
  },
  {
    img: "/icono9.png",
    title: "Tiendas Online",
    desc: "Tu negocio abierto 24/7 con presencia digital profesional.",
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      style={{
        padding: "clamp(60px, 10vw, 110px) clamp(20px, 6vw, 60px)",
        background: "var(--cream)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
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
          Lo que ofrezco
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
            marginBottom: 16,
          }}
        >
          Servicios <em style={{ color: "var(--rust)" }}>creativos</em>
        </h2>

        <p
          className="reveal"
          style={{
            fontSize: "clamp(16px, 2vw, 18px)",
            fontStyle: "italic",
            color: "var(--dust)",
            marginBottom: 16,
            maxWidth: 560,
            lineHeight: 1.7,
          }}
        >
          Estilos únicos y personalizados a tu personalidad que te destaquen del
          resto.
        </p>

        <p
          className="reveal"
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(17px, 2vw, 20px)",
            color: "var(--rust)",
            fontStyle: "italic",
            marginBottom: "clamp(36px, 5vw, 56px)",
          }}
        >
          — Cada proyecto se diseña desde cero, pensado para ti.
        </p>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              className="reveal service-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = "var(--rust)";
                e.currentTarget.style.boxShadow =
                  "0 16px 40px rgba(192,82,42,.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "var(--light)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="service-bar" />
              <img
                src={s.img}
                alt={s.title}
                style={{
                  width: 80,
                  height: 80,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
              />
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(17px, 2vw, 20px)",
                  fontWeight: 700,
                  color: "var(--ink)",
                  marginBottom: 10,
                  letterSpacing: "-.5px",
                }}
              >
                {s.title}
              </div>
              <p
                style={{ fontSize: 15, lineHeight: 1.7, color: "var(--dust)" }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }

        .service-card {
          background: #FFFFFF;
          border: 1px solid var(--light);
          padding: 38px 30px;
          position: relative;
          overflow: hidden;
          transition: transform .3s, border-color .3s, box-shadow .3s;
          cursor: default;
        }

        .service-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--rust), var(--gold));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .3s;
        }

        .service-card:hover .service-bar {
          transform: scaleX(1);
        }

        /* Tablet: 2 columnas */
        @media (max-width: 900px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Mobile: 1 columna */
        @media (max-width: 520px) {
          .services-grid {
            grid-template-columns: 1fr;
          }

          .service-card {
            padding: 28px 22px;
          }
        }
      `}</style>
    </section>
  );
}
