/** Diferença de calendário real (respeita meses de 28–31 dias e anos bissextos). */
export function calendarDiff(start, now) {
  if (now < start) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, future: true }
  let years = now.getFullYear() - start.getFullYear()
  let months = now.getMonth() - start.getMonth()
  let days = now.getDate() - start.getDate()
  let hours = now.getHours() - start.getHours()
  let minutes = now.getMinutes() - start.getMinutes()
  let seconds = now.getSeconds() - start.getSeconds()
  if (seconds < 0) { seconds += 60; minutes-- }
  if (minutes < 0) { minutes += 60; hours-- }
  if (hours < 0) { hours += 24; days-- }
  if (days < 0) {
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate()
    months--
  }
  if (months < 0) { months += 12; years-- }
  return { years, months, days, hours, minutes, seconds, future: false }
}

export function parseDate(value) {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? null : d
}
