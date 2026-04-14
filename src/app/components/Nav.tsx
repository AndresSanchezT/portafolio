import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Bloquea scroll cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    ["#sobre-mi", "Sobre mí"],
    ["#servicios", "Servicios"],
    ["#proyectos", "Proyectos"],
    // ["#testimonios", "Testimonios"],
    ["#contacto", "Contacto"],
  ];

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          padding: "18px clamp(20px, 5vw, 60px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            scrolled || menuOpen ? "rgba(250,247,242,0.97)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(14px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? "1px solid #e6ddd0"
              : "1px solid transparent",
          transition: "all .4s ease",
        }}
      >
        {/* Logo */}
        <a
          href="#inicio"
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: 22,
            fontWeight: 900,
            fontStyle: "italic",
            color: "var(--ink)",
            textDecoration: "none",
            zIndex: 210,
          }}
        >
          <span style={{ color: "var(--rust)" }}>Andres </span>
          <span style={{ color: "var(--rust)" }}>Developer</span>
        </a>

        {/* Desktop links */}
        <ul
          className="nav-desktop-list"
          style={{
            display: "flex",
            gap: 36,
            listStyle: "none",
            alignItems: "center",
            margin: 0,
            padding: 0,
          }}
        >
          {links.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                style={{
                  fontFamily: "'DM Mono',monospace",
                  fontSize: 10,
                  letterSpacing: "2.5px",
                  color: "var(--dust)",
                  textDecoration: "none",
                  textTransform: "uppercase",
                  transition: "color .2s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--rust)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--dust)")
                }
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              style={{
                fontFamily: "'DM Mono',monospace",
                fontSize: 10,
                letterSpacing: "2px",
                textTransform: "uppercase",
                textDecoration: "none",
                background: "var(--rust)",
                color: "#fff",
                padding: "10px 22px",
                transition: "background .2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.background = "var(--ink)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.background = "var(--rust)")
              }
            >
              Contactar
            </a>
          </li>
        </ul>

        {/* Hamburger button — solo mobile */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          style={{
            display: "none",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 5,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
            zIndex: 210,
          }}
        >
          <span
            style={{
              display: "block",
              width: 24,
              height: 2,
              background: "var(--ink)",
              transition: "transform .3s, opacity .3s",
              transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: 24,
              height: 2,
              background: "var(--ink)",
              transition: "opacity .3s",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: "block",
              width: 24,
              height: 2,
              background: "var(--ink)",
              transition: "transform .3s, opacity .3s",
              transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className="nav-mobile-menu"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 190,
          background: "rgba(250,247,242,0.98)",
          backdropFilter: "blur(14px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transition: "opacity .35s ease",
        }}
      >
        {links.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(28px, 7vw, 40px)",
              fontWeight: 900,
              fontStyle: "italic",
              color: "var(--ink)",
              textDecoration: "none",
              letterSpacing: "-1px",
              transition: "color .2s",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--rust)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--ink)")
            }
          >
            {label}
          </a>
        ))}
        <a
          href="#contacto"
          onClick={() => setMenuOpen(false)}
          style={{
            fontFamily: "'DM Mono',monospace",
            fontSize: 11,
            letterSpacing: "3px",
            textTransform: "uppercase",
            textDecoration: "none",
            background: "var(--rust)",
            color: "#fff",
            padding: "14px 36px",
            marginTop: 8,
          }}
        >
          Contactar →
        </a>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .nav-desktop-list { display: none !important; }
          .nav-hamburger   { display: flex !important; }
        }
        @media (min-width: 768px) {
          .nav-mobile-menu { display: none !important; }
        }
      `}</style>
    </>
  );
}
