import React from 'react'
import { Phone, MessageSquare } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function FloatingActions({ onOpenQuote }) {
  const { content } = useSiteContent()
  const phone = content.company.phone || '08033097772'
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, '')}`

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={phoneHref}
        title={`Call ${phone}`}
        aria-label="Call Halcon Engineering"
        className="w-12 h-12 rounded-full bg-steel-800 hover:bg-steel-900 text-white shadow-lg flex items-center justify-center transition-transform duration-300 hover:scale-110 border border-white/15"
      >
        <Phone className="w-5 h-5" />
      </a>
      <button
        type="button"
        onClick={onOpenQuote}
        title="Request a Project Quote"
        aria-label="Request a Project Quote"
        className="w-12 h-12 rounded-full bg-halcon-blue hover:bg-halcon-navy text-white shadow-lg flex items-center justify-center transition-transform duration-300 hover:scale-110 border border-white/20"
      >
        <MessageSquare className="w-5 h-5" />
      </button>
    </div>
  )
}
