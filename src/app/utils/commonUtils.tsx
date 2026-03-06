/**
 * Formats a date string or Date object into a readable string.
 *
 * @example
 * formatDate(user.joinedAt); 
 * // "March 15, 2021" (default 'en-US')
 *
 * formatDate(user.joinedAt, 'en-GB'); 
 * // "15 March 2021"
 *
 * formatDate(user.joinedAt, 'en-US', { month: 'short' }); 
 * // "Mar 15, 2021"
 */

export function formatDate(
  dateString: string | Date,
  locale: string = 'en-US',
  options?: Intl.DateTimeFormatOptions
): string {
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;

  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  });
}