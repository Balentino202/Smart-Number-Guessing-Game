import ThinkBar from "../ui/ThinkBar";
import { X_COLOR, O_COLOR } from "../../constants/gameConstants";

interface PlayerCardProps {
  sym: string;
  label: string;
  score: number;
  isActive: boolean;
  showThink: boolean;
}

export default function PlayerCard({ sym, label, score, isActive, showThink }: PlayerCardProps) {
  const col = sym === "X" ? X_COLOR : O_COLOR;
  return (
    <div
      style={{
        position: "relative",
        padding: "0.7rem 1rem",
        border: `1px solid ${isActive ? col + "99" : "#1e3a5f"}`,
        borderRadius: 3,
        background: isActive ? `${col}0d` : "#0c1a2e",
        transition: "all 0.35s",
        minWidth: 112,
        overflow: "hidden",
        boxShadow: isActive ? `0 0 22px ${col}28, inset 0 0 18px ${col}08` : "none",
      }}
    >
      {isActive && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1.5,
            background: `linear-gradient(90deg, transparent, ${col}, transparent)`,
            animation: "scanBar 2s linear infinite",
          }}
        />
      )}

      <div
        style={{
          fontSize: "0.5rem",
          letterSpacing: "0.28em",
          marginBottom: 6,
          fontFamily: "'Orbitron', monospace",
          textTransform: "uppercase",
          color: isActive ? col + "cc" : "#3a6080",
        }}
      >
        {showThink ? <ThinkBar /> : label}
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span
          style={{
            fontSize: "1.9rem",
            fontWeight: 900,
            fontFamily: "'Orbitron', monospace",
            color: col,
            lineHeight: 1,
            textShadow: isActive ? `0 0 16px ${col}` : "none",
          }}
        >
          {sym}
        </span>
        <div>
          <div style={{ fontSize: "0.42rem", color: "#3a6080", letterSpacing: "0.12em" }}>SCORE</div>
          <div
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              fontFamily: "'Orbitron', monospace",
              color: isActive ? col : "#4a7aaa",
            }}
          >
            {score}
          </div>
        </div>
      </div>

      {isActive && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 1.5,
            background: `linear-gradient(90deg, transparent, ${col}, transparent)`,
            animation: "scanBar 2s 1s linear infinite",
          }}
        />
      )}
    </div>
  );
}