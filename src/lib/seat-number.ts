/** Seat labels are organiser-entered text, including rows or multiple seats. */
export function normalizeSeatNumber(value: string | null | undefined): string | null {
  return value?.trim() || null;
}