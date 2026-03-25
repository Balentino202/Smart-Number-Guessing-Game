import { DIFFICULTY, Difficulty } from "../constants/gameConstants";
import { checkWinner, getAvailableMoves } from "./gameLogic";

function minimax(board: (string | null)[], isMax: boolean, depth: number = 0): number {
  const r = checkWinner(board);
  if (r) {
    if (r.winner === "O") return 10 - depth;
    if (r.winner === "X") return depth - 10;
    return 0;
  }

  const moves = getAvailableMoves(board);
  if (isMax) {
    let best = -Infinity;
    for (const m of moves) {
      const b = [...board] as (string | null)[];
      b[m] = "O";
      best = Math.max(best, minimax(b, false, depth + 1));
    }
    return best;
  } else {
    let best = Infinity;
    for (const m of moves) {
      const b = [...board] as (string | null)[];
      b[m] = "X";
      best = Math.min(best, minimax(b, true, depth + 1));
    }
    return best;
  }
}

export function getAIMove(board: (string | null)[], diff: Difficulty): number {
  const avail = getAvailableMoves(board);
  if (!avail.length) return -1;
  if (diff === DIFFICULTY.EASY) return avail[Math.floor(Math.random() * avail.length)];
  if (diff === DIFFICULTY.MEDIUM && Math.random() < 0.45) return avail[Math.floor(Math.random() * avail.length)];

  let best = -Infinity;
  let move = avail[0];
  for (const m of avail) {
    const b = [...board] as (string | null)[];
    b[m] = "O";
    const s = minimax(b, false);
    if (s > best) {
      best = s;
      move = m;
    }
  }
  return move;
}