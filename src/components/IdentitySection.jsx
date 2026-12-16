import React from 'react'
import { Eye, Compass, Award } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

const ICONS = {
  eye: Eye,
  compass: Compass,
  award: Award,
}

export default function IdentitySection({ onOpenQuote }) {
  const { content } = useSiteContent()
  const cards = content.identityCards || []

  return (
    <section id="identity" className="relative z-20 -mt-20 sm:-mt-24 lg:-mt-20 pb-16">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Overlapping Action Pill Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <button
            type="button"
            onClick={onOpenQuote}
            className="bg-halcon-blue text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md hover:bg-halcon-navy hover:shadow-lg transition-all duration-300"
          >
            Book Appointment &amp; Consultation
          </button>
          <a
            href="#competences"
            className="bg-white text-steel-900 border border-steel-800 font-semibold text-sm px-7 py-3.5 rounded-full shadow-sm hover:bg-steel-900 hover:text-white transition-all duration-300"
          >
            Explore {content.competences?.length || 17} Competences
          </a>
        </div>

        {/* 3-Column Identity Cards: Vision, Mission, Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            const IconComponent = ICONS[card.icon] || Award
            return (
              <div
                key={card.id}
                className="bg-white rounded-xl shadow-lg border border-steel-100 p-7 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-halcon-blue text-white flex items-center justify-center shadow-md ring-4 ring-halcon-ice">
                  <IconComponent className="w-5 h-5" />
                </div>

                <h2 className="text-lg font-bold text-halcon-navy mb-3">{card.title}</h2>

                {card.description && (
                  <p className="text-sm text-steel-600 leading-relaxed">{card.description}</p>
                )}

                {card.bullets && (
                  <ul className="space-y-2.5 text-sm text-steel-700 text-left max-w-xs mx-auto mt-2">
                    {card.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-halcon-blue shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
