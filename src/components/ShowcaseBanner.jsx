import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function ShowcaseBanner({ onOpenQuote }) {
  const { content } = useSiteContent()
  const banner = content.showcaseBanner

  return (
    <section className="relative py-8">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="relative rounded-2xl overflow-hidden shadow-xl min-h-[360px] sm:min-h-[420px] flex items-end bg-halcon-deep">
          <img
            src={banner?.image || 'https://halcon-api.rojel-nigeria.workers.dev/media/halcon-hq-3.jpg'}
            alt="HALCON Engineering Associates Equipment Yard and Facility"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-halcon-deep/90 via-halcon-navy/65 to-halcon-deep/30" />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-halcon-navy/75 backdrop-blur-sm border border-halcon-cyan/45 text-halcon-cyan text-xs font-semibold uppercase tracking-[0.16em] mb-4">
              {banner.badge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              {banner?.heading || banner?.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-steel-200 leading-relaxed">
              {banner.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 bg-white text-halcon-navy font-semibold text-sm px-6 py-3.5 rounded-full shadow-lg hover:bg-steel-100 transition-all duration-300"
              >
                <span>{banner.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
