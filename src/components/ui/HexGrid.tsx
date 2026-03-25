export default function HexGrid() {
  return (
    <svg
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, opacity: 0.08 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="hx" width="54" height="93" patternUnits="userSpaceOnUse">
          <polygon points="27,2 52,15 52,42 27,55 2,42 2,15" fill="none" stroke="#00e5ff" strokeWidth="0.9" />
          <polygon points="27,48 52,61 52,88 27,93 2,88 2,61" fill="none" stroke="#00e5ff" strokeWidth="0.9" />
          <circle cx="27" cy="28" r="1.8" fill="#00e5ff" opacity={0.6} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hx)" />
    </svg>
  );
}