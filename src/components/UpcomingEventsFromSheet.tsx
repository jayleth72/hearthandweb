'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export interface UpcomingEvent {
  title: string
  date: string
  time: string
  location: string
  notes: string
  image?: string
  location_link?: string
}


function formatEventDate(dateStr: string): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function UpcomingEventsFromSheet() {
  const [events, setEvents] = useState<UpcomingEvent[]>([])
  const [sheetUrl, setSheetUrl] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const response = await fetch('/api/events-sheet')
        const data = await response.json()
        if (!cancelled) {
          if (!response.ok) {
            throw new Error(data.error || 'Failed to load events')
          }
          setEvents(data.events || [])
          setSheetUrl(data.sheetUrl || '')
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load events')
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-4" />
        <p className="text-gray-600">Loading upcoming events...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-red-600 text-center py-12">
        {error}
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No upcoming events.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-lg border border-orange-100 overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
          {event.image && (
            <div className="relative w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-contain max-w-full max-h-full"
                unoptimized
              />
            </div>
          )}
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
            <p className="text-gray-600 text-sm mb-2">
              {formatEventDate(event.date) || event.date}
            </p>
            {event.time && <p className="text-gray-600 text-sm mb-2">{event.time}</p>}
            {event.location_link && (
              <a
                href={event.location_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-gray-600 text-sm mb-2 underline underline-offset-2"
              >
                {event.location || event.location_link}
              </a>
            )}
            {event.notes && <p className="text-gray-600 text-sm">{event.notes}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
