// Decides which seasonal campaign (if any) is live, using Pakistan time.
import { campaigns } from '../data/site.js'

export const TIME_ZONE = 'Asia/Karachi'

// Current Pakistan time as 'YYYY-MM-DDTHH:mm', so it compares directly with config strings.
export function karachiNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(date).map((p) => [p.type, p.value]),
  )
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`
}

// A date-only end ('2027-03-09') includes that whole day; start/end are compared at their own precision.
export function isScheduled(c, now = karachiNow()) {
  if (!c.start || !c.end) return false
  return now.slice(0, c.start.length) >= c.start && now.slice(0, c.end.length) <= c.end
}

export function isLive(c, now) {
  if (c.mode === 'on') return true
  if (c.mode === 'auto') return isScheduled(c, now)
  return false
}

// The campaign to show: a ?preview=<id> match first, then the first live one.
export function activeCampaign(search = typeof window !== 'undefined' ? window.location.search : '') {
  const previewId = new URLSearchParams(search).get('preview')
  const preview = previewId && campaigns.find((c) => c.id === previewId)
  if (preview) return { ...preview, preview: true }
  const live = campaigns.find((c) => isLive(c))
  return live ? { ...live, preview: false } : null
}
