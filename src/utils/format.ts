/** Two-digit counts as shown on the cards: 8 becomes "08". */
export function formatCount(value: number): string {
  return String(value).padStart(2, '0');
}
