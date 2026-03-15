// Hacker News time-decay algorithm
// score = feltCount / (hoursAge + 2)^1.5

export function calculateResonanceScore(
  feltCount: number,
  createdAt: Date
): number {
  const hoursAge = (Date.now() - createdAt.getTime()) / 3_600_000;
  return feltCount / Math.pow(hoursAge + 2, 1.5);
}
