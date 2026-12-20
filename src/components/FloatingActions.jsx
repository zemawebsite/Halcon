import React from 'react'
import { Phone } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function FloatingActions() {
  const { content } = useSiteContent()
  const phone = content.company.phone || '08033097772'
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, '')}`

  return (
    <div className="fixed bottom-6 right-5 z-40">
      <a
        href={phoneHref}
        title={`Call ${phone}`}
        aria-label="Call Halcon Engineering"
        className="w-12 h-12 rounded-full bg-halcon-navy hover:bg-halcon-blue text-white shadow-lg flex items-center justify-center transition-colors border border-white/20"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  )
}
