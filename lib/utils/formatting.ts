/**
 * Returns a human-readable relative time string (e.g. "5 minutes ago").
 * Uses Intl.RelativeTimeFormat for locale-aware output.
 */
export function formatDistanceToNow(date: Date): string {
  const now = Date.now()
  const diffMs = now - date.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)

  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

  if (diffSec < 60) return rtf.format(-diffSec, 'second')
  if (diffMin < 60) return rtf.format(-diffMin, 'minute')
  if (diffHour < 24) return rtf.format(-diffHour, 'hour')
  if (diffDay < 30) return rtf.format(-diffDay, 'day')

  const diffMonth = Math.floor(diffDay / 30)
  if (diffMonth < 12) return rtf.format(-diffMonth, 'month')

  const diffYear = Math.floor(diffDay / 365)
  return rtf.format(-diffYear, 'year')
}

/**
 * Truncates a string to maxLength, appending an ellipsis if needed.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - 1) + '…'
}

/**
 * Formats a date as a readable string (e.g. "Jun 17, 2026").
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/**
 * Capitalizes the first character of a string.
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
