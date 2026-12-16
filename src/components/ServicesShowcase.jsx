import React, { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'
import TopoContourBackground from './TopoContourBackground'

const FILTERS = [
  { key: 'all', label: 'All Competences' },
  { key: 'civil', label: 'Civil, Roads & Bridges' },
  { key: 'marine', label: 'Marine, Foundations & Oil/Gas' },
  { key: 'epc', label: 'Buildings, Steel & EPC' },
]

export default function ServicesShowcase() {
  const { content } = useSiteContent()
  const showcase = content.showcaseSection || content.showcaseHeader || {}
  const featuredCategories = content.featuredCategories || []
  const competences = content.competences || []
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredCompetences =
    activeFilter === 'all'
      ? competences
      : competences.filter((item) => item.category === activeFilter)

  const handleCardSelect = (filterKey) => {
    setActiveFilter(filterKey || 'all')
    const el = document.getElementById('competences')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="disciplines" className="relative py-20 overflow-hidden">
      <TopoContourBackground variant="subtle" />
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-halcon-blue">
            {showcase.eyebrow || 'Our Core Disciplines'}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-steel-900">
            {showcase.heading || showcase.title || 'Major Construction Works & Engineering Capabilities'}
          </h2>
          <p className="mt-3 text-sm text-steel-500">{showcase.subtitle || ''}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-20">
          {(featuredCategories || []).map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCardSelect(category.filterKey)}
              className="group relative h-[460px] rounded-xl overflow-hidden shadow-lg text-left focus:outline-none focus:ring-2 focus:ring-halcon-blue"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-halcon-deep/95 via-halcon-deep/40 to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                {category.tag && (
                  <span className="px-3 py-1 rounded-full bg-halcon-deep/80 backdrop-blur-sm border border-white/20 text-[11px] font-semibold uppercase tracking-wider text-steel-100">
                    {category.tag}
                  </span>
                )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                {category.location && (
                  <p className="text-[11px] uppercase tracking-[0.15em] text-steel-300 font-semibold mb-1">
                    {category.location}
                  </p>
                )}
                <h3 className="text-xl font-bold tracking-tight">{category.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-steel-200/90 leading-relaxed line-clamp-2">
                  {category.subtitle}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-steel-200 group-hover:text-white transition-colors">
                  <span>Explore competences</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div
          id="competences"
          className="scroll-mt-10 bg-steel-50 rounded-2xl border border-steel-200 p-6 sm:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-steel-200">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-halcon-blue">
                Our Service Offering
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-steel-900 mt-1">
                {competences.length} Core Engineering Competences
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.key
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setActiveFilter(filter.key)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-halcon-blue text-white shadow-sm'
                        : 'bg-white text-steel-700 border border-steel-200 hover:border-halcon-blue hover:text-halcon-blue'
                    }`}
                  >
                    {filter.key === 'all' ? `All ${competences.length} Competences` : filter.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompetences.map((item, idx) => (
              <div
                key={`${item.number}-${idx}`}
                className="bg-white rounded-xl border border-steel-200/80 p-5 flex items-start gap-4 hover:border-halcon-blue/50 hover:shadow-md transition-all duration-200"
              >
                <span className="w-8 h-8 rounded-lg bg-halcon-ice text-halcon-blue font-bold text-xs flex items-center justify-center shrink-0">
                  {String(item.number || idx + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-steel-800 leading-snug">{item.title}</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-steel-400 shrink-0 mt-0.5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
