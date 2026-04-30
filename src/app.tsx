import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import Background from "./components/ui/Background";
import Brackets from "./components/ui/Brackets";
import GlitchTitle from "./components/ui/GlitchTitle";
import PlayerCard from "./components/game/PlayerCard";
import Cell from "./components/game/Cell";
import WinLine from "./components/game/WinLine";
import LeftPanel from "./components/panels/LeftPanel";
import RightPanel from "./components/panels/RightPanel";
import useParticles from "./hooks/useParticles";

import {
  DIFFICULTY,
  X_COLOR,
  O_COLOR,
  EMPTY,
  type Difficulty,
} from "./constants/gameConstants";

import { checkWinner } from "./utils/gameLogic";
import { getAIMove } from "./utils/aiEngine";
import { calcScore } from "./utils/scoring";

import type { CellValue, Player, Result, LogEntry } from "./types/game";

export default function TicTacToe() {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(EMPTY));
  const [curP, setCurP] = useState<Player>("X");
  const [diff, setDiff] = useState<Difficulty>(DIFFICULTY.MEDIUM);
  const [result, setResult] = useState<Result | null>(null);
  const [wCombo, setWCombo] = useState<number[]>([]);
  const [scores, setScores] = useState({ player: 0, ai: 0, draws: 0 });
  const [moves, setMoves] = useState(0);
  const [animated, setAnimated] = useState<Set<number>>(new Set());
  const [thinking, setThinking] = useState(false);
  const [log, setLog] = useState<LogEntry[]>([{ msg: "── SYSTEM ONLINE ──", id: 0 }]);
  const [lastGain, setLastGain] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const spawnPts = useParticles(canvasRef);

  const addLog = useCallback(
    (msg: string) => setLog((l) => [{ msg, id: Date.now() }, ...l].slice(0, 8)),
    []
  );

  const fireParticles = useCallback(
    (combo: number[], winner: Player) => {
      const cv = canvasRef.current;
      if (!cv || !boardRef.current) return;

      const cr = cv.getBoundingClientRect();
      const cells = boardRef.current.querySelectorAll("[data-cidx]");

      combo.forEach((idx) => {
        const el = cells[idx] as HTMLElement | undefined;
        if (!el) return;
        const r = el.getBoundingClientRect();
        spawnPts(
          r.left - cr.left + r.width / 2,
          r.top - cr.top + r.height / 2,
          winner === "X" ? X_COLOR : O_COLOR
        );
      });
    },
    [spawnPts]
  );

  const processResult = useCallback(
    (nb: CellValue[], mc: number): boolean => {
      const r = checkWinner(nb);
      if (!r) return false;

      setResult(r);
      setWCombo(r.combo);
      setTimeout(() => fireParticles(r.combo, r.winner as Player), 260);

      if (r.winner === "X") {
        const pts = calcScore(mc);
        setScores((s) => ({ ...s, player: s.player + pts }));
        setLastGain(`+${pts}`);
        addLog(`▶ PLAYER WINS! +${pts}pts [${mc} MOVES]`);
      } else if (r.winner === "O") {
        const pts = calcScore(mc);
        setScores((s) => ({ ...s, ai: s.ai + pts }));
        setLastGain(null);
        addLog(`▶ AI WINS [${diff.toUpperCase()}] — ${mc} MOVES`);
      } else {
        setScores((s) => ({ ...s, draws: s.draws + 1 }));
        setLastGain(null);
        addLog("▶ DRAW — GRID STALEMATE");
      }

      return true;
    },
    [diff, fireParticles, addLog]
  );

  const handleClick = useCallback(
    (idx: number) => {
      if (board[idx] || result || curP !== "X" || thinking) return;

      const nb = [...board] as CellValue[];
      nb[idx] = "X";
      const nm = moves + 1;

      setAnimated((s) => new Set([...s, idx]));
      setBoard(nb);
      setMoves(nm);
      addLog(`▶ YOU → [${idx}] MOVE ${nm}`);

      if (!processResult(nb, nm)) {
        setCurP("O");
        setThinking(true);

        const delay = diff === DIFFICULTY.EASY ? 420 : diff === DIFFICULTY.MEDIUM ? 700 : 980;

        timerRef.current = setTimeout(() => {
          const aim = getAIMove(nb, diff);
          if (aim !== -1) {
            const ab = [...nb] as CellValue[];
            ab[aim] = "O";
            const am = nm + 1;

            setAnimated((s) => new Set([...s, aim]));
            setBoard(ab);
            setMoves(am);
            addLog(`▶ AI → [${aim}] MOVE ${am}`);
            processResult(ab, am);
          }

          setCurP("X");
          setThinking(false);
        }, delay);
      }
    },
    [board, result, curP, thinking, moves, diff, processResult, addLog]
  );

  const reset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setBoard(Array(9).fill(EMPTY));
    setCurP("X");
    setResult(null);
    setWCombo([]);
    setMoves(0);
    setAnimated(new Set());
    setThinking(false);
    setLastGain(null);
    addLog("── NEW ROUND INITIATED ──");
  }, [addLog]);

  const resetAll = useCallback(() => {
    reset();
    setScores({ player: 0, ai: 0, draws: 0 });
    setLog([{ msg: "── FULL RESET ──", id: Date.now() }]);
  }, [reset]);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const statusCol = result
    ? result.winner === "X" ? X_COLOR : result.winner === "O" ? O_COLOR : "#39ff14"
    : thinking ? O_COLOR : curP === "X" ? X_COLOR : O_COLOR;

  const statusTxt = result
    ? result.winner === "X" ? `YOU WIN ${lastGain ?? ""}` : result.winner === "O" ? "AI WINS" : "DRAW"
    : thinking ? "AI PROCESSING" : "PLAYER MOVE";

  return (
    <>
      <canvas
        ref={canvasRef}
        width={window.innerWidth}
        height={window.innerHeight}
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 200,
        }}
      />

      <Background />

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a1525",
          position: "relative",
          zIndex: 1,
          padding: "1rem",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "clamp(0.6rem, 2vw, 1.4rem)",
            alignItems: "flex-start",
            flexWrap: "wrap",
            justifyContent: "center",
            maxWidth: 1000,
            width: "100%",
          }}
        >
          <LeftPanel
            diff={diff}
            setDiff={setDiff}
            moves={moves}
            draws={scores.draws}
            onNew={reset}
            onReset={resetAll}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.7rem",
              flex: "0 0 auto",
            }}
          >
            <GlitchTitle />
            <div
              style={{
                fontSize: "0.5rem",
                letterSpacing: "0.55em",
                color: "#2a4a7a",
                fontFamily: "'Orbitron', monospace",
                marginBottom: 2,
              }}
            >
              NEURAL GRID ARENA
            </div>

            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <PlayerCard
                sym="X"
                label="PLAYER"
                score={scores.player}
                isActive={!result && curP === "X" && !thinking}
                showThink={false}
              />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <span
                  style={{
                    fontFamily: "'Orbitron', monospace",
                    fontSize: "0.52rem",
                    color: "#2a4a7a",
                    letterSpacing: "0.15em",
                  }}
                >
                  VS
                </span>
                <div
                  style={{
                    width: 1,
                    height: 24,
                    background: "linear-gradient(to bottom, transparent, #1e3a5f, transparent)",
                  }}
                />
              </div>
              <PlayerCard
                sym="O"
                label="AI OPP"
                score={scores.ai}
                isActive={!result && (curP === "O" || thinking)}
                showThink={thinking}
              />
            </div>

            <div
              style={{
                padding: "0.48rem 1.6rem",
                borderRadius: 2,
                border: `1px solid ${statusCol}66`,
                background: `${statusCol}0e`,
                color: statusCol,
                fontSize: "0.7rem",
                letterSpacing: "0.28em",
                fontFamily: "'Orbitron', monospace",
                textTransform: "uppercase",
                textShadow: `0 0 14px ${statusCol}`,
                minWidth: 255,
                textAlign: "center",
                transition: "all 0.4s",
                boxShadow: result
                  ? `0 0 28px ${statusCol}33, inset 0 0 22px ${statusCol}0a`
                  : "none",
                animation: result ? "floatUp 0.3s ease-out" : undefined,
              }}
            >
              {statusTxt}
            </div>

            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  inset: -2,
                  borderRadius: 4,
                  background: "linear-gradient(135deg, #ff339966, #bf5fff44, #00e5ff66)",
                  animation: "borderGlow 3s ease-in-out infinite",
                  zIndex: -1,
                }}
              />
              <div
                ref={boardRef}
                style={{
                  position: "relative",
                  padding: 3,
                  borderRadius: 3,
                  background: "#0f1e35",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 2,
                    background: "#1e3a5f",
                    padding: 2,
                    borderRadius: 2,
                    position: "relative",
                  }}
                >
                  {board.map((val, idx) => (
                    <div key={idx} data-cidx={idx}>
                      <Cell
                        val={val}
                        idx={idx}
                        isWin={wCombo.includes(idx)}
                        isNew={animated.has(idx)}
                        onClick={() => handleClick(idx)}
                        canClick={!val && !result && !thinking && curP === "X"}
                        curP={curP}
                      />
                    </div>
                  ))}

                  {result && wCombo.length > 0 && (
                    <WinLine combo={wCombo} winner={result.winner as Player} />
                  )}
                </div>

                <Brackets color="#2a5a8a" size={13} />
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span
                style={{
                  fontSize: "0.47rem",
                  color: "#2a4a7a",
                  letterSpacing: "0.2em",
                  fontFamily: "'Share Tech Mono', monospace",
                  marginRight: 5,
                }}
              >
                MOVE
              </span>
              {Array.from({ length: 9 }, (_, i) => (
                <div
                  key={i}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    transition: "all 0.3s",
                    background: i < moves ? (i % 2 === 0 ? X_COLOR : O_COLOR) : "#1e3a5f",
                    boxShadow: i < moves ? `0 0 6px ${i % 2 === 0 ? X_COLOR : O_COLOR}` : "none",
                  }}
                />
              ))}
            </div>
          </div>

          <RightPanel scores={scores} log={log} />
        </div>
      </div>
    </>
  );
}
