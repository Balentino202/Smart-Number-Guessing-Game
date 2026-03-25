import { X_COLOR } from "../../constants/gameConstants";

interface XMarkProps {
  win: boolean;
  anim: boolean;
}

export default function XMark({ win, anim }: XMarkProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      style={{
        width: "58%",
        height: "58%",
        filter: win
          ? `drop-shadow(0 0 10px ${X_COLOR}) drop-shadow(0 0 28px ${X_COLOR}88)`
          : `drop-shadow(0 0 6px ${X_COLOR}77)`,
        animation: anim ? "markIn 0.32s cubic-bezier(0.34,1.56,0.64,1) forwards" : "none",
        transform: anim ? "scale(1)" : "scale(0)",
        opacity: anim ? 1 : 0,
      }}
    >
      <line x1="13" y1="13" x2="67" y2="67" stroke={X_COLOR} strokeWidth="9" strokeLinecap="round" />
      <line x1="67" y1="13" x2="13" y2="67" stroke={X_COLOR} strokeWidth="9" strokeLinecap="round" />
      <line x1="13" y1="13" x2="67" y2="67" stroke="#ffccdd" strokeWidth="2.5" strokeLinecap="round" opacity={0.7} />
      <line x1="67" y1="13" x2="13" y2="67" stroke="#ffccdd" strokeWidth="2.5" strokeLinecap="round" opacity={0.7} />
      {win && (
        <line
          x1="13"
          y1="13"
          x2="67"
          y2="67"
          stroke={X_COLOR}
          strokeWidth="1.2"
          strokeDasharray="5 5"
          opacity={0.55}
          style={{ animation: "dashMove 0.9s linear infinite" }}
        />
      )}
    </svg>
  );
}