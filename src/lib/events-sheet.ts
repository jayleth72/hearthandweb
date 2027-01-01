interface SheetEvent {
  title: string
  date: string
  time: string
  location: string
  notes: string
  image: string
  video?: string
  artists?: string
  location_link?: string
}

export interface UpcomingEvent {
  title: string
  date: string
  time: string
  location: string
  notes: string
  image?: string
  video?: string
  artists?: string
  location_link?: string
}

export function parseCsvLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  result.push(current)
  return result
}

export async function getUpcomingEvents(): Promise<UpcomingEvent[]> {
  const sheetUrl = process.env.EVENTS_SHEET_CSV_URL
  if (!sheetUrl) {
    return []
  }
  const response = await fetch(sheetUrl, { next: { revalidate: 3600 } })
  if (!response.ok) {
    throw new Error('Failed to fetch events sheet')
  }
  const text = await response.text()
  const lines = text.split('\n').filter((line) => line.trim().length > 0)
  if (lines.length === 0) {
    return []
  }
  const headers = parseCsvLine(lines[0]).map((h) => h.trim())
  const events: UpcomingEvent[] = []
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i])
    const record: Record<string, string> = {}
    headers.forEach((header, idx) => {
      record[header] = cells[idx] !== undefined ? cells[idx].trim() : ''
    })
    const title = record['title'] || ''
    const date = record['date'] || ''
    if (!title || !date) continue
    const eventDate = new Date(date)
    if (isNaN(eventDate.getTime())) continue
    if (eventDate < today) continue
    events.push({
      title,
      date,
      time: record['time'] || '',
      location: record['location'] || '',
      notes: record['notes'] || '',
      image: record['image'] || '',
      video: record['video'] || '',
      artists: record['artists'] || '',
      location_link: record['location_link'] || '',
    })
  }
  events.sort((a, b) => {
    const da = new Date(a.date).getTime()
    const db = new Date(b.date).getTime()
    if (da !== db) return da - db
    return (a.time || '').localeCompare(b.time || '')
  })
  return events
}

export async function getEventById(id: string): Promise<UpcomingEvent | null> {
  const events = await getUpcomingEvents()
  return events.find((e) => e.title === id) || null
}

export const EVENT_ARTISTS: string[] = ['Kyah']
