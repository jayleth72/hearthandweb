import { getEventById } from '@/lib/events-sheet'
import { notFound } from 'next/navigation'

interface PageProps {
  params: Promise<{ id: string }>
}

export const revalidate = 3600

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

export default async function EventDetail({ params }: PageProps) {
  const { id } = await params
  let event = await getEventById(id)
  if (!event && id.includes('%')) {
    event = await getEventById(decodeURIComponent(id))
  }

  if (!event) {
    notFound()
  }

  const locationQuery = encodeURIComponent(event.location || '')
  const mapUrl = `https://maps.google.com/maps?q=${locationQuery}&output=embed`

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100 overflow-hidden">
          {event.video ? (
            <div className="relative w-full h-96 bg-gray-100 flex items-center justify-center overflow-hidden">
              <video
                src={event.video}
                controls
                className="w-full h-96 object-contain"
              />
            </div>
          ) : event.image ? (
            <div className="relative w-full h-96 bg-gray-100 flex items-center justify-center overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ) : null}
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.title}</h1>
            <p className="text-gray-600 mb-4">{formatEventDate(event.date)}</p>
            {event.time && <p className="text-gray-600 mb-4">{event.time}</p>}
            {event.location && <p className="text-gray-600 mb-4">{event.location}</p>}
            {event.location_link && (
              <a
                href={event.location_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 text-sm font-medium transition-colors underline underline-offset-2 mb-4"
              >
                {event.location || event.location_link}
              </a>
            )}
            {event.notes && (
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-2">About this event</h2>
                <p className="text-gray-700">{event.notes}</p>
              </div>
            )}

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Location Map</h2>
              <div className="w-full h-96 rounded-lg overflow-hidden border border-gray-200">
                <iframe
                  src={mapUrl}
                  title={`Map for ${event.location || 'event location'}`}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>

            {event.artists && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Face-Painting Artists</h2>
                <p className="text-gray-700">{event.artists}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
