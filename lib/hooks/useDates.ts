export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  });
}

// Parse a "YYYY-MM-DD" event date as a local calendar day (not UTC midnight).
function toLocalDay(dateString: string) {
  const [y, m, d] = dateString.split("-").map(Number)
  if (!y || !m || !d) return new Date(dateString)
  return new Date(y, m - 1, d)
}

// An event is upcoming until the end of its day.
export function isUpcoming(dateString: string) {
  if (!dateString) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return toLocalDay(dateString).getTime() >= today.getTime()
}

// Upcoming events only, soonest first.
export function upcomingOnly<T extends { date: string }>(events: T[]) {
  return events
    .filter((e) => isUpcoming(e.date))
    .sort((a, b) => toLocalDay(a.date).getTime() - toLocalDay(b.date).getTime())
}
