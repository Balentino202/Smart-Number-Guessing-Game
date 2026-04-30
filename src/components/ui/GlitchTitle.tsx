import type { CSSProperties } from "react";

export default function GlitchTitle() {
  const base: CSSProperties = {
    fontFamily: "'Orbitron', monospace",
    fontWeight: 900,
    fontSize: "clamp(1.5rem, 3.8vw, 2.6rem)",
    letterSpacing: "0.28em",
    textTransform: "uppercase",
  };

  return (
    <div style={{ position: "relative", display: "inline-block", marginBottom: 4 }}>
      <div
        style={{
          ...base,
          background: "linear-gradient(90deg, #ff3399 0%, #bf5fff 45%, #00e5ff 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          animation: "titleGlitch 5s infinite",
          position: "relative",
          zIndex: 2,
        }}
      >
        TIC-TAC-TOE
      </div>

      <div
        style={{
          ...base,
          position: "absolute",
          inset: 0,
          color: "#ff3399",
          WebkitTextFillColor: "#ff3399",
          opacity: 0,
          animation: "glitchA 5s infinite",
          clipPath: "polygon(0 20%, 100% 20%, 100% 45%, 0 45%)",
        }}
      >
        TIC-TAC-TOE
      </div>

      <div
        style={{
          ...base,
          position: "absolute",
          inset: 0,
          color: "#00e5ff",
          WebkitTextFillColor: "#00e5ff",
          opacity: 0,
          animation: "glitchB 5s infinite",
          clipPath: "polygon(0 58%, 100% 58%, 100% 78%, 0 78%)",
        }}
      >
        TIC-TAC-TOE
      </div>
    </div>
  );
}
