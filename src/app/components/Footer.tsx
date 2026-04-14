export default function Footer() {
  return (
    <footer
      style={{
        background: "#0a0703",
        padding: "32px 60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1px solid rgba(255,255,255,.05)",
        flexWrap: "wrap",
        gap: 16,
      }}
    >
      <div
        style={{
          fontFamily: "'Playfair Display',serif",
          fontSize: 18,
          fontWeight: 900,
          fontStyle: "italic",
          color: "#fff",
        }}
      >
        <span style={{ color: "var(--rust)" }}>A</span>ndres
        <span style={{ color: "var(--rust)" }}>.</span>
      </div>
      <div
        style={{
          fontFamily: "'DM Mono',monospace",
          fontSize: 10,
          letterSpacing: "2px",
          color: "rgba(255,255,255,.3)",
        }}
      >
        © 2026 · Andres Sánchez · Lima, Perú
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        {[
          ["GitHub", "https://github.com/AndresSanchezT"],
          [
            "LinkedIn",
            "https://www.linkedin.com/in/andres-sanchez-trujillo-62412b238",
          ],
          // ["Portafolio", "https://andresportfolio-iota.vercel.app/"],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "'DM Mono',monospace",
              fontSize: 10,
              letterSpacing: "2px",
              color: "rgba(255,255,255,.3)",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "color .2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--rust)")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,.3)")
            }
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
