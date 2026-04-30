import { useState, type CSSProperties } from "react";
import XMark from "./XMark";
import OMark from "./OMark";
import { X_COLOR, O_COLOR } from "../../constants/gameConstants";
import type { CellValue, Player } from "../../types/game";

interface CellProps {
  val: CellValue;
  idx: number;
  isWin: boolean;
  isNew: boolean;
  onClick: () => void;
  canClick: boolean;
  curP: Player;
}

const CORNERS: CSSProperties[] = [
  { top: 7, left: 7 },
  { top: 7, right: 7 },
  { bottom: 7, left: 7 },
  { bottom: 7, right: 7 },
];

export default function Cell({ val, idx, isWin, isNew, onClick, canClick, curP }: CellProps) {
  const [hov, setHov] = useState(false);
  const col = val === "X" ? X_COLOR : O_COLOR;
  const hColBg = curP === "X" ? "rgba(255,51,153,0.07)" : "rgba(0,229,255,0.07)";
  const hColRing = curP === "X" ? X_COLOR : O_COLOR;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => canClick && setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "clamp(90px, 21vw, 128px)",
        height: "clamp(90px, 21vw, 128px)",
        background: isWin
          ? val === "X" ? "rgba(255,51,153,0.12)" : "rgba(0,229,255,0.12)"
          : hov ? hColBg : "#0f1e35",
        cursor: canClick ? "crosshair" : "default",
        transition: "background 0.22s",
        overflow: "hidden",
      }}
    >
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18, pointerEvents: "none" }}>
        <line x1="0" y1="50%" x2="18%" y2="50%" stroke="#00e5ff" strokeWidth="0.6" />
        <line x1="82%" y1="50%" x2="100%" y2="50%" stroke="#00e5ff" strokeWidth="0.6" />
        <line x1="50%" y1="0" x2="50%" y2="18%" stroke="#00e5ff" strokeWidth="0.6" />
        <line x1="50%" y1="82%" x2="50%" y2="100%" stroke="#00e5ff" strokeWidth="0.6" />
        <circle cx="50%" cy="50%" r="3.5" fill="none" stroke="#00e5ff" strokeWidth="0.6" />
      </svg>

      {CORNERS.map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: isWin ? col : "#2a4a7a",
            boxShadow: isWin ? `0 0 8px ${col}` : "none",
            ...pos,
          }}
        />
      ))}

      {isWin && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle, ${col}25, transparent 68%)`,
            animation: "winPulse 0.95s ease-in-out infinite",
          }}
        />
      )}

      {hov && canClick && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${hColRing}, transparent)`,
            animation: "scanH 1.4s linear infinite",
          }}
        />
      )}

      {hov && canClick && (
        <div style={{ position: "absolute", opacity: 0.15 }}>
          {curP === "X" ? <XMark win={false} anim={false} /> : <OMark win={false} anim={false} />}
        </div>
      )}

      {val === "X" && <XMark win={isWin} anim={isNew} />}
      {val === "O" && <OMark win={isWin} anim={isNew} />}

      {!val && (
        <div
          style={{
            position: "absolute",
            bottom: 5,
            right: 7,
            fontSize: "0.45rem",
            color: "#2a4a7a",
            fontFamily: "'Share Tech Mono', monospace",
          }}
        >
          {idx}
        </div>
      )}
    </div>
  );
}
