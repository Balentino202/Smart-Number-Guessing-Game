import { DIFFICULTY, type Difficulty } from "../constants/gameConstants";
import type { CellValue } from "../types/game";
import { checkWinner, getAvailableMoves } from "./gameLogic";

function minimax(board: CellValue[], isMax: boolean, depth = 0): number {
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
      const b = [...board] as CellValue[];
      b[m] = "O";
      best = Math.max(best, minimax(b, false, depth + 1));
    }
    return best;
  } else {
    let best = Infinity;
    for (const m of moves) {
      const b = [...board] as CellValue[];
      b[m] = "X";
      best = Math.min(best, minimax(b, true, depth + 1));
    }
    return best;
  }
}

export function getAIMove(board: CellValue[], diff: Difficulty): number {
  const avail = getAvailableMoves(board);
  if (!avail.length) return -1;

  if (diff === DIFFICULTY.EASY) return avail[Math.floor(Math.random() * avail.length)];
  if (diff === DIFFICULTY.MEDIUM && Math.random() < 0.45) return avail[Math.floor(Math.random() * avail.length)];

  let best = -Infinity;
  let move = avail[0];
  for (const m of avail) {
    const b = [...board] as CellValue[];
    b[m] = "O";
    const s = minimax(b, false);
    if (s > best) {
      best = s;
      move = m;
    }
  }
  return move;
}
