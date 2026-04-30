export const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
] as const;

export type Difficulty = "Easy" | "Medium" | "Hard";

export const DIFFICULTY = {
  EASY:   "Easy"   as Difficulty,
  MEDIUM: "Medium" as Difficulty,
  HARD:   "Hard"   as Difficulty,
};

export const DIFF_COLORS: Record<Difficulty, string> = {
  Easy:   "#39ff14",
  Medium: "#ffb700",
  Hard:   "#ff3399",
};

export const X_COLOR = "#ff3399";
export const O_COLOR = "#00e5ff";
export const EMPTY   = "" as const;
