'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { ChecklistItem } from '@/types/wordpress'

export interface EventChecklistType {
  id: string | number
  eventName: string
  eventDate?: string
  eventTimeStart?: string
  eventTimeEnd?: string
  eventAddress?: string
  eventMapsLink?: string
  contactInfo?: string
  eventTheme?: string
  paymentStatus?: 'free' | 'need_to_pay'
  items?: ChecklistItem[]
  lastModified?: string
}

interface EventChecklistProps {
  key?: string
  eventId?: string | number
  eventName: string
}

export function EventChecklist({ eventId, eventName }: EventChecklistProps) {
  const [items, setItems] = useState<ChecklistItem[]>([
    { text: 'Face painting supplies', completed: false, category: 'Supplies' },
    { text: 'Henna cones and applicators', completed: false, category: 'Supplies' },
    { text: 'Table and chairs', completed: false, category: 'Equipment' },
    { text: 'Tablecloth', completed: false, category: 'Equipment' },
    { text: 'Water access', completed: false, category: 'Setup' },
    { text: 'Shade/umbrella', completed: false, category: 'Setup' },
  ])

  const toggleItem = (index: number) => {
    setItems(prev => prev.map((item, i) => (i === index ? { ...item, completed: !item.completed } : item)))
  }

  const removeItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }

  const completedCount = items.filter(i => i.completed).length
  const progress = items.length > 0 ? (completedCount / items.length) * 100 : 0

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-start gap-3">
          <h3 className="text-xl font-bold text-gray-900">{eventName}</h3>
          {eventId && (
            <span className="inline-flex items-center gap-1 bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-xs font-medium">
              <Plus size={14} fill="currentColor" />
              Event #{String(eventId)}
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <h4 className="font-semibold text-gray-700 mb-3">Checklist Items</h4>
          <div className="space-y-2">
            {items.length === 0 ? (
              <p className="text-gray-400 text-sm italic">No items yet.</p>
            ) : (
              items.map((item, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-white rounded border border-gray-100">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleItem(index)}
                    className="w-4 h-4 text-pink-600 rounded border-gray-300 focus:ring-pink-500"
                  />
                  <span className={`text-sm ${item.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                    {item.text}
                  </span>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-gray-300 hover:text-red-500 transition-colors p-1 rounded hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-4 border-t border-gray-200 pt-4">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>{completedCount}/{items.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-4">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-sm font-medium"
          >
            <Plus size={18} />
            Add Item
          </button>
        </div>
      </div>
    </div>
  )
}

export default EventChecklist
