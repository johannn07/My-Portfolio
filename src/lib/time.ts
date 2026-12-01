/** "9:41 PM" in `timeZone`, whatever the visitor's own zone is. */
export function formatClock(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone }).format(date)
}
