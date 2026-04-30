export type CellValue = "X" | "O" | "";

export type Player = "X" | "O";

export interface Result {
  winner: Player | "draw";
  combo: number[];
}

export interface LogEntry {
  id: number;
  msg: string;
}
