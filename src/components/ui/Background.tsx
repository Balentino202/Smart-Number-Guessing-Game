import HexGrid from "./HexGrid";

export default function Background() {
  return (
    <>
      <HexGrid />

      <div
        style={{
          position: "fixed",
          top: "8%",
          left: "4%",
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,51,153,0.1), transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
          filter: "blur(36px)",
        }}
      />

      <div
        style={{
          position: "fixed",
          bottom: "8%",
          right: "4%",
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,229,255,0.1), transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
          filter: "blur(36px)",
        }}
      />

      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 150,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.055) 2px, rgba(0,0,0,0.055) 4px)",
          animation: "crtScroll 6s linear infinite",
        }}
      />

      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 151,
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </>
  );
}
