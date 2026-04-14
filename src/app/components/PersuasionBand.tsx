export default function PersuasionBand() {
  const phrases = [
    {
      num: "01",
      text: "Creo sistemas web que automatizan tu negocio y te ahorran tiempo valioso.",
    },
    {
      num: "02",
      text: "Una página web profesional es la presentación de tu negocio — genera más clientes y aumenta tus ingresos.",
    },
    {
      num: "03",
      text: "Destaca del resto. Marca la diferencia con una carta de presentación digital que inspire confianza.",
    },
    {
      num: "04",
      text: "Tu competencia ya tiene presencia online. ¿Cuántos clientes estás perdiendo sin una web que te represente?",
    },
  ];

  return (
    <section
      style={{
        background: "var(--dark-bg)",
        padding: "clamp(60px, 10vw, 90px) clamp(20px, 6vw, 60px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `repeating-linear-gradient(0deg, rgba(255,255,255,.015) 0px, rgba(255,255,255,.015) 1px, transparent 1px, transparent 60px)`,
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
          Por qué importa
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
            fontSize: "clamp(28px, 4vw, 52px)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-2px",
            color: "#fff",
            marginBottom: "clamp(36px, 5vw, 60px)",
          }}
        >
          Tu negocio merece
          <br />
          <em style={{ color: "var(--rust)" }}>
            estar en el nivel que corresponde.
          </em>
        </h2>

        <div className="persuasion-grid">
          {phrases.map(({ num, text }) => (
            <div
              key={num}
              className="reveal persuasion-card"
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(192,82,42,.08)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "rgba(255,255,255,.03)")
              }
            >
              <span className="persuasion-num">{num}</span>
              <p
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(16px, 2vw, 20px)",
                  fontStyle: "italic",
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,.7)",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                "{text}"
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .persuasion-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }

        .persuasion-card {
          background: rgba(255,255,255,.03);
          border: 1px solid rgba(255,255,255,.06);
          padding: 36px 32px;
          position: relative;
          overflow: hidden;
          transition: background .3s;
          cursor: default;
        }

        .persuasion-num {
          position: absolute;
          top: 16px;
          right: 20px;
          font-family: 'Playfair Display', serif;
          font-size: 60px;
          font-weight: 900;
          color: rgba(192,82,42,.1);
          line-height: 1;
        }

        /* Mobile: 1 columna */
        @media (max-width: 600px) {
          .persuasion-grid {
            grid-template-columns: 1fr;
          }

          .persuasion-card {
            padding: 28px 22px;
          }

          .persuasion-num {
            font-size: 44px;
          }
        }
      `}</style>
    </section>
  );
}
