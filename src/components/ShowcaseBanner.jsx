import React from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function ShowcaseBanner({ onOpenQuote }) {
  return (
    <section className="bg-white pb-20 pt-4">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="relative rounded-2xl overflow-hidden shadow-xl min-h-[360px] sm:min-h-[420px] flex items-end bg-halcon-deep">
          <img
            src="./images/showcase-epc.jpg"
            alt="HALCON Industrial and EPC Engineering Facility"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-halcon-deep/90 via-halcon-navy/65 to-halcon-deep/30" />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-steel-300/30 text-steel-100 text-xs font-semibold uppercase tracking-[0.16em] mb-4">
              Turnkey EPC &amp; Industrial Delivery
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              Built for Complexity. Engineered for Longevity.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-steel-200 leading-relaxed">
              From rigid hard-standing drilling pads and overhead reservoirs to structural steel
              fabrication and complete plant hook-ups, Halcon executes mission-critical projects
              safely and on schedule.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 bg-white text-halcon-navy font-semibold text-sm px-6 py-3.5 rounded-full shadow-lg hover:bg-steel-100 transition-all duration-300"
              >
                <span>Schedule a Site Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
