/**
 * Quick calendar navigation: clicking the title ("October 2026") opens the
 * MONTH grid; clicking the year opens the YEAR grid. Saves stepping back month
 * by month to reach, say, October of last year.
 */

export const SHORT_MONTHS = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"] as const;

/** Years per page in the year grid (3 columns x 4 rows). */
export const YEARS_PER_PAGE = 12;

/** The 12 years of the page that contains `year`, aligned to multiples of 12. */
export function yearsOfPage(year: number): number[] {
  const start = Math.floor(year / YEARS_PER_PAGE) * YEARS_PER_PAGE;
  return Array.from({ length: YEARS_PER_PAGE }, (_, i) => start + i);
}

/** First day of the month (LOCAL date). */
export const startOfMonthLocal = (year: number, month: number) => new Date(year, month, 1);
