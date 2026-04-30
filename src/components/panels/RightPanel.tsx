import Brackets from "../ui/Brackets";
import LogEntry from "../ui/LogEntry";

interface RightPanelProps {
  scores: { player: number; ai: number; draws: number };
  log: { msg: string; id: number }[];
}

export default function RightPanel({ scores, log }: RightPanelProps) {
  return (
    <div className="panel-right">
      {/* SCOREBOARD */}
      <div style={{ position: "relative", border: "1px solid #1e3a5f", borderRadius: 3, padding: "0.8rem 1rem", background: "#0c1a2e", overflow: "hidden" }}>
        <Brackets color="#2a4a7a" />
        <div style={{ fontSize: "0.5rem", letterSpacing: "0.32em", color: "#3a6080", fontFamily: "'Orbitron', monospace", marginBottom: 12 }}>SCOREBOARD</div>
        {[
          { label: "PLAYER", val: scores.player, col: "#ff3399" },
          { label: "AI OPP", val: scores.ai,     col: "#00e5ff" },
          { label: "DRAWS",  val: scores.draws,   col: "#39ff14" },
        ].map(({ label, val, col }) => (
          <div key={label} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: "0.47rem", color: "#3a6080", letterSpacing: "0.15em", marginBottom: 2 }}>{label}</div>
            <div style={{ fontSize: "1.45rem", fontWeight: 900, fontFamily: "'Orbitron', monospace", color: val > 0 ? col : "#1e3a5f", textShadow: val > 0 ? `0 0 12px ${col}` : "none" }}>
              {val}
            </div>
          </div>
        ))}
      </div>

      {/* BATTLE LOG */}
      <div style={{ position: "relative", border: "1px solid #1e3a5f", borderRadius: 3, padding: "0.8rem 1rem", background: "#0c1a2e", flex: 1 }}>
        <div style={{ fontSize: "0.5rem", letterSpacing: "0.32em", color: "#3a6080", fontFamily: "'Orbitron', monospace", marginBottom: 8 }}>BATTLE.LOG</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5, minHeight: 90 }}>
          {log.map((e, i) => (
            <LogEntry key={e.id} msg={e.msg} age={i} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 7 }}>
          <span style={{ fontSize: "0.52rem", color: "#2a4a7a", fontFamily: "'Share Tech Mono', monospace" }}>{">"}</span>
          <div style={{ width: 7, height: 9, background: "#00e5ff", opacity: 0.7, animation: "blink 1s linear infinite" }} />
        </div>
      </div>

      {/* WIN MATRIX */}
      <div style={{ border: "1px solid #1e3a5f", borderRadius: 3, padding: "0.75rem 1rem", background: "#0c1a2e" }}>
        <div style={{ fontSize: "0.5rem", letterSpacing: "0.28em", color: "#3a6080", fontFamily: "'Orbitron', monospace", marginBottom: 8 }}>WIN.MATRIX</div>
        {[["—", "ROWS (×3)"], ["║", "COLS (×3)"], ["╲╱", "DIAGS (×2)"]].map(([sym, label]) => (
          <div key={label as string} style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 5 }}>
            <span style={{ fontSize: "0.8rem", color: "#3a6080", fontFamily: "monospace", width: 18 }}>{sym as string}</span>
            <span style={{ fontSize: "0.48rem", color: "#4a7aaa", letterSpacing: "0.1em" }}>{label as string}</span>
          </div>
        ))}
        <div style={{ borderTop: "1px solid #1e3a5f", paddingTop: 7, marginTop: 3 }}>
          <div style={{ fontSize: "0.47rem", color: "#3a6080", lineHeight: 1.9, fontFamily: "'Share Tech Mono', monospace" }}>
            8 WIN CONDITIONS<br />CHECKED PER MOVE
          </div>
        </div>
      </div>
    </div>
  );
}
