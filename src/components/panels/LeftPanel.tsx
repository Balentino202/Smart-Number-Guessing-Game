import { DIFFICULTY, DIFF_COLORS, type Difficulty } from "../../constants/gameConstants";
import Brackets from "../ui/Brackets";

interface LeftPanelProps {
  diff: Difficulty;
  setDiff: React.Dispatch<React.SetStateAction<Difficulty>>;
  moves: number;
  draws: number;
  onNew: () => void;
  onReset: () => void;
}

const difficulties = Object.values(DIFFICULTY);

export default function LeftPanel({ diff, setDiff, moves, draws, onNew, onReset }: LeftPanelProps) {
  return (
    <div className="panel-left">
      {/* SYS STATUS */}
      <div style={{ position: "relative", border: "1px solid #1e3a5f", borderRadius: 3, padding: "0.8rem 1rem", background: "#0c1a2e", overflow: "hidden" }}>
        <Brackets color="#2a4a7a" />
        <div style={{ fontSize: "0.5rem", letterSpacing: "0.32em", color: "#3a6080", fontFamily: "'Orbitron', monospace", marginBottom: 10 }}>SYS.STATUS</div>
        {[
          ["VERSION", "2.4.1",           "#4a7aaa"        ],
          ["DIFF",    diff.toUpperCase(), DIFF_COLORS[diff]],
          ["MOVES",   `${moves} / 9`,    "#4a7aaa"        ],
          ["DRAWS",   draws,              "#4a7aaa"        ],
        ].map(([k, v, c]) => (
          <div key={k as string} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: "0.5rem", color: "#4a7aaa", letterSpacing: "0.12em" }}>{k as string}</span>
            <span style={{ fontSize: "0.58rem", fontFamily: "'Orbitron', monospace", color: c as string }}>{v as string | number}</span>
          </div>
        ))}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, #00e5ff55, transparent)", animation: "scanBar 4s linear infinite" }} />
      </div>

      {/* DIFFICULTY */}
      <div style={{ position: "relative", border: "1px solid #1e3a5f", borderRadius: 3, padding: "0.8rem 1rem", background: "#0c1a2e" }}>
        <div style={{ fontSize: "0.5rem", letterSpacing: "0.32em", color: "#3a6080", fontFamily: "'Orbitron', monospace", marginBottom: 10 }}>DIFFICULTY</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {difficulties.map((d) => {
            const active = d === diff;
            return (
              <button
                key={d}
                onClick={() => { setDiff(d); onNew(); }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "0.38rem 0.65rem",
                  border: `1px solid ${active ? DIFF_COLORS[d] + "88" : "#1e3a5f"}`,
                  borderRadius: 2,
                  background: active ? `${DIFF_COLORS[d]}14` : "transparent",
                  color: active ? DIFF_COLORS[d] : "#4a7aaa",
                  fontSize: "0.6rem",
                  letterSpacing: "0.16em",
                  cursor: "pointer",
                  fontFamily: "'Orbitron', monospace",
                  textTransform: "uppercase",
                  transition: "all 0.2s",
                  boxShadow: active ? `0 0 12px ${DIFF_COLORS[d]}33` : "none",
                }}
              >
                <span style={{ fontSize: "0.65rem" }}>{active ? "▶" : "·"}</span>
                {d}
              </button>
            );
          })}
        </div>
      </div>

      {/* NEW GAME / RESET ALL */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {[
          { label: "NEW GAME",  color: "#00e5ff", fn: onNew    },
          { label: "RESET ALL", color: "#ff3399", fn: onReset  },
        ].map(({ label, color, fn }) => (
          <button
            key={label}
            onClick={fn}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${color}15`;
              e.currentTarget.style.boxShadow = `0 0 14px ${color}33`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.boxShadow = "none";
            }}
            style={{
              padding: "0.48rem",
              border: `1px solid ${color}55`,
              borderRadius: 2,
              background: "transparent",
              color,
              fontSize: "0.58rem",
              letterSpacing: "0.2em",
              cursor: "pointer",
              fontFamily: "'Orbitron', monospace",
              textTransform: "uppercase",
              transition: "all 0.2s",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* SCORE ALGO */}
      <div style={{ border: "1px solid #1e3a5f", borderRadius: 3, padding: "0.75rem 1rem", background: "#0c1a2e" }}>
        <div style={{ fontSize: "0.5rem", letterSpacing: "0.28em", color: "#3a6080", fontFamily: "'Orbitron', monospace", marginBottom: 8 }}>SCORE.ALGO</div>
        {["BASE = 100", "BONUS = (9−MOVES)×15", "TOTAL = BASE + BONUS"].map((line, i) => (
          <div key={i} style={{ fontSize: "0.5rem", fontFamily: "'Share Tech Mono', monospace", color: i === 2 ? "#00e5ffaa" : "#4a7aaa", lineHeight: 1.9 }}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
