'use client'

import { Hero } from '@/components/Hero'
import { InstagramGallery } from '../components/InstagramGallery'
import { UpcomingEventsFromSheet } from '@/components/UpcomingEventsFromSheet'

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      {/* Logo and main text section */}
      <InstagramGallery />
      {/* Where to Find Us Next section (same as events page) */}
      <section className="max-w-7xl mx-auto mt-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Where to Find Us Next</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            See our upcoming events and appearances.
          </p>
        </div>
        <UpcomingEventsFromSheet />
      </section>
    </div>
  )
}
