import { WINNING_COMBOS, EMPTY } from "../constants/gameConstants";
import type { CellValue, Player } from "../types/game";

interface CheckWinnerResult {
  winner: Player | "draw";
  combo: number[];
}

export function checkWinner(board: CellValue[]): CheckWinnerResult | null {
  for (const [a, b, c] of WINNING_COMBOS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return { winner: board[a] as Player, combo: [a, b, c] };
  }
  return board.every((c) => c !== EMPTY) ? { winner: "draw", combo: [] } : null;
}

export function getAvailableMoves(board: CellValue[]): number[] {
  const moves: number[] = [];
  for (let i = 0; i < 9; i++) if (!board[i]) moves.push(i);
  return moves;
}
