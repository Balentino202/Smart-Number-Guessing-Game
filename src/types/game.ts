/** Symbol that can occupy a cell */
export type Symbol = "X" | "O" | "";

/** Player whose turn it is */
export type Player = "X" | "O";

/** Result after each move */
export interface Result {
  winner: Player | "draw";
  combo: number[];                // indexes of the winning trio (empty if draw)
}

/** Log entry displayed on the right panel */
export interface LogEntry {
  id: number;
  msg: string;
}

/** Difficulty enumeration – keep it in sync with constants */
export type Difficulty = "Easy" | "Medium" | "Hard";

