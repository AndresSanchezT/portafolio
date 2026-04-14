import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<{ [key: string]: string }>({
    name: "",
    email: "",
    biz: "",
    msg: "",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", biz: "", msg: "" });
  };
  const inp = {
    background: "rgba(255,255,255,.04)",
    border: "none",
    borderBottom: "1px solid rgba(255,255,255,.15)",
    padding: "12px 10px",
    color: "#fff",
    fontFamily: "'Cormorant Garamond',serif",
    fontSize: 18,
    outline: "none",
    width: "100%",
    transition: "border-color .2s",
  };

  return (
    <section
      id="contacto"
      style={{
        padding: "110px 60px",
        background: "var(--dark-bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -100,
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "'Playfair Display',serif",
          fontSize: 400,
          fontWeight: 900,
          color: "transparent",
          WebkitTextStroke: "1px rgba(192,82,42,.04)",
          lineHeight: 1,
          pointerEvents: "none",
        }}
      >
        C
      </div>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "start",
          }}
        >
          <div className="reveal-left">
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
              Hablemos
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
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(32px,4vw,52px)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-2px",
                color: "#fff",
                marginBottom: 20,
              }}
            >
              ¿Tienes un proyecto
              <br />
              <em style={{ color: "var(--rust)" }}>en mente?</em>
            </h2>
            <p
              style={{
                fontSize: 19,
                fontStyle: "italic",
                lineHeight: 1.75,
                color: "rgba(255,255,255,.5)",
                marginBottom: 40,
                maxWidth: 380,
              }}
            >
              Cuéntame qué necesita tu negocio. Respondo en menos de 24 horas
              con una propuesta personalizada.
            </p>
            {[
              {
                icon: "✉",
                label: "Email",
                val: "andresstdev@gmail.com",
                href: "",
              },
              {
                icon: "☎",
                label: "WhatsApp",
                val: "+51 924 087 168",
                href: "tel:+51924087168",
              },
              {
                icon: "in",
                label: "LinkedIn",
                val: "andressanchez-trujillo",
                href: "https://www.linkedin.com/in/andres-sanchez-trujillo-62412b238",
              },
            ].map(({ icon, label, val, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "18px 0",
                  borderBottom: "1px solid rgba(255,255,255,.06)",
                  textDecoration: "none",
                  transition: "padding-left .3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.paddingLeft = "8px")
                }
                onMouseLeave={(e) => (e.currentTarget.style.paddingLeft = "0")}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    border: "1px solid rgba(255,255,255,.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                    color: "rgba(255,255,255,.5)",
                    transition: "background .2s, border-color .2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--rust)";
                    e.currentTarget.style.borderColor = "var(--rust)";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,.1)";
                    e.currentTarget.style.color = "rgba(255,255,255,.5)";
                  }}
                >
                  {icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'DM Mono',monospace",
                      fontSize: 9,
                      color: "rgba(255,255,255,.3)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                    }}
                  >
                    {label}
                  </div>
                  <div style={{ fontSize: 16, color: "rgba(255,255,255,.7)" }}>
                    {val}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="reveal-right">
            {sent ? (
              <div
                style={{
                  background: "rgba(192,82,42,.1)",
                  border: "1px solid var(--rust)",
                  padding: "48px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 16 }}>✦</div>
                <p
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 24,
                    fontStyle: "italic",
                    color: "#fff",
                  }}
                >
                  ¡Mensaje enviado!
                </p>
                <p
                  style={{
                    fontSize: 16,
                    color: "rgba(255,255,255,.5)",
                    marginTop: 8,
                  }}
                >
                  Te responderé en menos de 24 horas.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 20 }}
              >
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 22,
                    fontStyle: "italic",
                    color: "#fff",
                    marginBottom: 8,
                  }}
                >
                  Cuéntame sobre tu proyecto
                </div>
                {[
                  {
                    name: "name",
                    placeholder: "Tu nombre *",
                    type: "text",
                    required: true,
                  },
                  {
                    name: "email",
                    placeholder: "Tu email *",
                    type: "email",
                    required: true,
                  },
                  {
                    name: "biz",
                    placeholder: "Tu negocio o empresa",
                    type: "text",
                    required: false,
                  },
                ].map((f) => (
                  <input
                    key={f.name}
                    {...f}
                    value={form[f.name]}
                    onChange={handleChange}
                    style={inp}
                    onFocus={(e) =>
                      (e.target.style.borderBottomColor = "var(--rust)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderBottomColor =
                        "rgba(255,255,255,.15)")
                    }
                  />
                ))}
                <textarea
                  name="msg"
                  placeholder="¿Qué necesitas? *"
                  required
                  value={form.msg}
                  onChange={handleChange}
                  rows={4}
                  style={{ ...inp, resize: "vertical" }}
                  onFocus={(e) =>
                    (e.target.style.borderBottomColor = "var(--rust)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderBottomColor = "rgba(255,255,255,.15)")
                  }
                />
                <button
                  type="submit"
                  style={{
                    background: "var(--rust)",
                    color: "#fff",
                    border: "2px solid var(--rust)",
                    padding: "15px 36px",
                    fontFamily: "'DM Mono',monospace",
                    fontSize: 11,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "all .3s",
                    alignSelf: "flex-start",
                  }}
                  onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--rust)";
                  }}
                  onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                    e.currentTarget.style.background = "var(--rust)";
                    e.currentTarget.style.color = "#fff";
                  }}
                >
                  Enviar mensaje →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
