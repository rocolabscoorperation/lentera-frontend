/**
 * A score as the instrument writes it: two decimals with a comma (`2,65`).
 * A whole number, as older templates return, is shown as it is.
 */
export function formatScore(score: number): string {
  return Number.isInteger(score) ? String(score) : score.toFixed(2).replace('.', ',')
}
