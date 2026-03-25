import { O_COLOR } from "../../constants/gameConstants";

interface OMarkProps {
  win: boolean;
  anim: boolean;
}

export default function OMark({ win, anim }: OMarkProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      style={{
        width: "58%",
        height: "58%",
        filter: win
          ? `drop-shadow(0 0 10px ${O_COLOR}) drop-shadow(0 0 28px ${O_COLOR}88)`
          : `drop-shadow(0 0 6px ${O_COLOR}77)`,
        animation: anim ? "markIn 0.32s cubic-bezier(0.34,1.56,0.64,1) forwards" : "none",
        transform: anim ? "scale(1)" : "scale(0)",
        opacity: anim ? 1 : 0,
      }}
    >
      <circle cx="40" cy="40" r="26" fill="none" stroke={O_COLOR} strokeWidth="9" />
      <circle cx="40" cy="40" r="26" fill="none" stroke="#aaffff" strokeWidth="2.5" opacity={0.7} />
      <circle cx="40" cy="40" r="18" fill="none" stroke={O_COLOR} strokeWidth="1" opacity={0.3} />
      {win && (
        <circle
          cx="40"
          cy="40"
          r="26"
          fill="none"
          stroke={O_COLOR}
          strokeWidth="2"
          strokeDasharray="9 9"
          opacity={0.55}
          style={{ animation: "dashMoveR 1.3s linear infinite" }}
        />
      )}
    </svg>
  );
}