import { useEffect, useState } from "react";

const lines = [
  { text: "Andrés Sánchez", class: "line-name" },
  { text: "Developer", class: "line-role" },
];

export default function PageLoader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"typing" | "hold" | "exit">("typing");
  const [nameChars, setNameChars] = useState(0);
  const [roleChars, setRoleChars] = useState(0);
  const [visible, setVisible] = useState(true);

  const name = lines[0].text;
  const role = lines[1].text;

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;

    // Type name
    let n = 0;
    const typeName = () => {
      if (n <= name.length) {
        setNameChars(n++);
        t = setTimeout(typeName, 68);
      } else {
        // pause then type role
        t = setTimeout(typeRole, 320);
      }
    };

    let r = 0;
    const typeRole = () => {
      if (r <= role.length) {
        setRoleChars(r++);
        t = setTimeout(typeRole, 80);
      } else {
        setPhase("hold");
        t = setTimeout(() => {
          setPhase("exit");
          t = setTimeout(() => {
            setVisible(false);
            onDone();
          }, 900);
        }, 900);
      }
    };

    t = setTimeout(typeName, 400);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <>
      <style>{css}</style>
      <div className={`pl-root ${phase === "exit" ? "pl-exit" : ""}`}>
        {/* Grain overlay */}
        <div className="pl-grain" />

        {/* Radial glow center */}
        <div className="pl-glow" />

        {/* Ember particles */}
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="pl-ember"
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}

        {/* Decorative lines */}
        <div className="pl-deco-top" />
        <div className="pl-deco-bottom" />

        {/* Content */}
        <div className="pl-content">
          <div className="pl-eyebrow">
            <span className="pl-dash" />
            <span className="pl-eyebrow-text">Portfolio</span>
            <span className="pl-dash" />
          </div>

          <h1 className="pl-name">
            {name.slice(0, nameChars)}
            {nameChars < name.length && <span className="pl-cursor" />}
          </h1>

          <h2 className="pl-role">
            {nameChars >= name.length && (
              <>
                {role.slice(0, roleChars)}
                {roleChars < role.length && <span className="pl-cursor" />}
                {roleChars >= role.length && phase !== "exit" && (
                  <span className="pl-cursor pl-cursor-blink" />
                )}
              </>
            )}
          </h2>

          <div className="pl-tagline">
            {roleChars >= role.length && (
              <span className="pl-tagline-text">
                Crafting digital experiences
              </span>
            )}
          </div>
        </div>

        {/* Bottom bar progress */}
        <div className="pl-bar-wrap">
          <div
            className="pl-bar"
            style={{
              width:
                phase === "hold" || phase === "exit"
                  ? "100%"
                  : `${Math.round(
                      ((nameChars + roleChars) / (name.length + role.length)) *
                        90,
                    )}%`,
            }}
          />
        </div>
      </div>
    </>
  );
}

/* ─── STYLES ─── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=DM+Mono:wght@300;400&display=swap');

  .pl-root {
    position: fixed; inset: 0; z-index: 99999;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    background: radial-gradient(ellipse 80% 60% at 50% 48%, #d9611e 0%, #bf5220 30%, #8c3612 65%, #3d1608 100%);
    overflow: hidden;
    transition: opacity 0.85s cubic-bezier(.77,0,.18,1), transform 0.85s cubic-bezier(.77,0,.18,1);
  }
  .pl-exit {
    opacity: 0;
    transform: scale(1.04);
    pointer-events: none;
  }

  /* Grain */
  .pl-grain {
    position: absolute; inset: -50%;
    width: 200%; height: 200%;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.09'/%3E%3C/svg%3E");
    pointer-events: none; animation: pl-grain-move 1.6s steps(2) infinite;
  }
  @keyframes pl-grain-move {
    0%   { transform: translate(0,0); }
    25%  { transform: translate(-3%,-2%); }
    50%  { transform: translate(2%,3%); }
    75%  { transform: translate(-2%,1%); }
    100% { transform: translate(0,0); }
  }

  /* Glow */
  .pl-glow {
    position: absolute;
    width: 560px; height: 360px;
    background: radial-gradient(ellipse, rgba(255,200,120,.22) 0%, transparent 70%);
    border-radius: 50%; pointer-events: none;
    animation: pl-pulse-glow 3s ease-in-out infinite alternate;
  }
  @keyframes pl-pulse-glow {
    from { transform: scale(1); opacity: .7; }
    to   { transform: scale(1.18); opacity: 1; }
  }

  /* Embers */
  .pl-ember {
    position: absolute;
    width: 3px; height: 3px;
    border-radius: 50%;
    background: rgba(255, 220, 140, 0.75);
    box-shadow: 0 0 6px 2px rgba(255,180,60,.5);
    bottom: 12%;
    left: calc(12% + var(--i) * 4.8%);
    animation: pl-float calc(3.5s + var(--i) * 0.22s) ease-in infinite;
    animation-delay: calc(var(--i) * 0.31s);
    opacity: 0;
  }
  @keyframes pl-float {
    0%   { transform: translateY(0) scale(1); opacity: 0; }
    15%  { opacity: 1; }
    80%  { opacity: .4; }
    100% { transform: translateY(-55vh) scale(.3) translateX(calc(var(--i) * 3px - 24px)); opacity: 0; }
  }

  /* Deco lines */
  .pl-deco-top, .pl-deco-bottom {
    position: absolute; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,220,140,.3) 30%, rgba(255,220,140,.3) 70%, transparent);
  }
  .pl-deco-top { top: 22%; }
  .pl-deco-bottom { bottom: 22%; }

  /* Content */
  .pl-content {
    position: relative; z-index: 2;
    text-align: center;
    display: flex; flex-direction: column; align-items: center;
    gap: 0;
  }

  /* Eyebrow */
  .pl-eyebrow {
    display: flex; align-items: center; gap: 14px;
    margin-bottom: 28px;
    animation: pl-fade-in 0.6s ease both;
  }
  .pl-eyebrow-text {
    font-family: 'DM Mono', monospace;
    font-size: 11px; font-weight: 300;
    letter-spacing: 0.38em;
    color: rgba(255,220,150,.65);
    text-transform: uppercase;
  }
  .pl-dash {
    display: block; width: 36px; height: 1px;
    background: rgba(255,220,150,.35);
  }

  /* Name */
  .pl-name {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3rem, 8vw, 6.4rem);
    font-weight: 900;
    font-style: italic;
    color: #fff8f0;
    line-height: 1.05;
    letter-spacing: -0.01em;
    text-shadow:
      0 2px 40px rgba(0,0,0,.35),
      0 0 80px rgba(255,200,100,.12);
    min-height: 1.1em;
  }

  /* Role */
  .pl-role {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.4rem, 4vw, 2.9rem);
    font-weight: 300;
    letter-spacing: 0.32em;
    color: rgba(255, 210, 150, 0.88);
    text-transform: uppercase;
    margin-top: 8px;
    min-height: 1.3em;
    text-shadow: 0 0 30px rgba(255,180,80,.25);
  }

  /* Tagline */
  .pl-tagline {
    margin-top: 28px;
    min-height: 1.4em;
  }
  .pl-tagline-text {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.25em;
    color: rgba(255,200,130,.45);
    text-transform: lowercase;
    animation: pl-fade-in 0.8s ease both;
  }

  /* Cursor */
  .pl-cursor {
    display: inline-block;
    width: 3px; height: 0.85em;
    background: rgba(255,220,150,.85);
    margin-left: 4px;
    vertical-align: middle;
    border-radius: 1px;
    animation: pl-blink .55s step-end infinite;
  }
  .pl-cursor-blink { animation: pl-blink .8s step-end infinite; }
  @keyframes pl-blink {
    0%,100% { opacity: 1; } 50% { opacity: 0; }
  }

  /* Progress bar */
  .pl-bar-wrap {
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px;
    background: rgba(255,255,255,.07);
  }
  .pl-bar {
    height: 100%;
    background: linear-gradient(90deg, rgba(255,180,80,.6), rgba(255,230,150,.9));
    transition: width 0.35s cubic-bezier(.4,0,.2,1);
    box-shadow: 0 0 12px rgba(255,200,80,.5);
  }

  @keyframes pl-fade-in {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
