import React from 'react'
import { Eye, Compass, Award } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'
import TopoContourBackground from './TopoContourBackground'

const ICONS = {
  eye: Eye,
  compass: Compass,
  award: Award,
}

export default function IdentitySection({ onOpenQuote }) {
  const { content } = useSiteContent()
  const cards = content.identityCards || []

  return (
    <section id="identity" className="relative z-20 -mt-20 sm:-mt-24 lg:-mt-20 pb-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-20 sm:top-24 lg:top-20">
        <TopoContourBackground />
      </div>
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Overlapping Action Pill Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <button
            type="button"
            onClick={onOpenQuote}
            className="bg-gradient-to-r from-halcon-blue via-halcon-light to-halcon-glow text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-halcon-blue/30 hover:shadow-xl hover:shadow-halcon-glow/35 hover:scale-[1.02] transition-all duration-300"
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
                className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg shadow-halcon-navy/10 border border-white border-t-4 border-t-halcon-blue p-7 text-center hover:-translate-y-1.5 hover:shadow-xl hover:shadow-halcon-blue/15 hover:border-t-halcon-cyan transition-all duration-300"
              >
                <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-gradient-to-br from-halcon-blue to-halcon-glow text-white flex items-center justify-center shadow-md shadow-halcon-blue/30 ring-4 ring-sky-100">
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
