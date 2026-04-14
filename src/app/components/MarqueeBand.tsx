const MARQUEE_PHRASES = [
  "Diseño Web Artístico",
  "Software a Medida",
  "E-commerce",
  "Apps Móviles",
  "Sistemas Administrables",
  "Landing Pages",
  "Pasarelas de Pago",
  "Dashboard de Gestión",
  "Diseño Web Artístico",
  "Software a Medida",
  "E-commerce",
  "Apps Móviles",
  "Sistemas Administrables",
  "Landing Pages",
  "Pasarelas de Pago",
  "Dashboard de Gestión",
];

export default function MarqueeBand() {
  return (
    <div
      style={{
        background: "var(--rust)",
        padding: "14px 0",
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,.1)",
        borderBottom: "1px solid rgba(0,0,0,.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 0,
          animation: "marquee 22s linear infinite",
          whiteSpace: "nowrap",
          width: "max-content",
        }}
      >
        {MARQUEE_PHRASES.map((p, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'DM Mono',monospace",
              fontSize: 11,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.85)",
              padding: "0 32px",
            }}
          >
            {p}{" "}
            <span style={{ color: "rgba(255,255,255,.4)", margin: "0 4px" }}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
