import { X_COLOR, O_COLOR } from "../../constants/gameConstants";
import type { Player } from "../../types/game";

interface WinLineProps {
  combo: number[];
  winner: Player;
}

const LINE_COORDS: Record<string, { x1: string; y1: string; x2: string; y2: string }> = {
  "0,1,2": { x1: "16%", y1: "16%", x2: "84%", y2: "16%" },
  "3,4,5": { x1: "16%", y1: "50%", x2: "84%", y2: "50%" },
  "6,7,8": { x1: "16%", y1: "84%", x2: "84%", y2: "84%" },
  "0,3,6": { x1: "16%", y1: "16%", x2: "16%", y2: "84%" },
  "1,4,7": { x1: "50%", y1: "16%", x2: "50%", y2: "84%" },
  "2,5,8": { x1: "84%", y1: "16%", x2: "84%", y2: "84%" },
  "0,4,8": { x1: "16%", y1: "16%", x2: "84%", y2: "84%" },
  "2,4,6": { x1: "84%", y1: "16%", x2: "16%", y2: "84%" },
};

export default function WinLine({ combo, winner }: WinLineProps) {
  const coords = LINE_COORDS[combo.join(",")];
  if (!coords) return null;

  const col = winner === "X" ? X_COLOR : O_COLOR;
  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 20 }}
    >
      <line
        x1={coords.x1}
        y1={coords.y1}
        x2={coords.x2}
        y2={coords.y2}
        stroke={col}
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{
          filter: `drop-shadow(0 0 7px ${col}) drop-shadow(0 0 18px ${col})`,
          strokeDasharray: 600,
          strokeDashoffset: 600,
          animation: "drawStrike 0.55s 0.15s ease-out forwards",
        }}
      />
    </svg>
  );
}
