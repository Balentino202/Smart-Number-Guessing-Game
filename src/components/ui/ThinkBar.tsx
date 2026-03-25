import { O_COLOR } from "../../constants/gameConstants";

export default function ThinkBar() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <span
        style={{
          fontSize: "0.52rem",
          color: O_COLOR,
          letterSpacing: "0.25em",
          fontFamily: "'Orbitron', monospace",
        }}
      >
        COMPUTING
      </span>

      <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 20 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              width: 3,
              background: O_COLOR,
              borderRadius: 1,
              boxShadow: `0 0 5px ${O_COLOR}`,
              animation: `thinkBar 0.7s ${i * 0.1}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}