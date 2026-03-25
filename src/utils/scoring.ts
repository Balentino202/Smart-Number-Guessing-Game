export function calcScore(moves: number): number {
  return 100 + Math.max(0, (9 - moves) * 15);
}