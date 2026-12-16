import React, { useState, useEffect } from 'react'
import { MapPin, Search, Maximize2, X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function PastProjectsSection({ onOpenQuote }) {
  const { content } = useSiteContent()
  const projects = content.pastProjects || []
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))]

  const filtered = projects.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory
    if (!matchesCat) return false
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.location || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q)
    )
  })

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % filtered.length)
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, filtered.length])

  if (projects.length === 0) return null

  const activeProject = lightboxIdx !== null ? filtered[lightboxIdx] : null

  return (
    <section id="projects" className="bg-white py-20 border-t border-steel-100">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-halcon-blue">
              Project Archive
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-steel-900">
              Executed Works &amp; Engineering Portfolio
            </h2>
            <p className="mt-2 text-sm text-steel-500">
              Click any completed project photograph to inspect full-resolution details.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, institutions, or states..."
              aria-label="Filter past projects"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-steel-200 text-sm text-steel-800 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat)
                  setLightboxIdx(null)
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-halcon-blue to-halcon-glow text-white shadow-md shadow-halcon-blue/25'
                    : 'bg-steel-100 text-steel-700 hover:bg-halcon-ice hover:text-halcon-blue'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((proj, idx) => (
            <article
              key={proj.id}
              onClick={() => setLightboxIdx(idx)}
              className="group cursor-pointer bg-white rounded-2xl border border-steel-200/80 shadow-sm hover:shadow-xl hover:border-halcon-cyan/60 overflow-hidden flex flex-col transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden bg-halcon-deep">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover contrast-[1.05] saturate-[1.06] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-halcon-deep/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                {proj.category && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-halcon-deep/90 border border-halcon-cyan/35 text-[11px] font-semibold text-sky-100">
                    {proj.category}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-halcon-navy text-[11px] font-bold inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                  <span>Inspect</span>
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-bold text-steel-900 group-hover:text-halcon-blue transition-colors leading-snug">
                  {proj.title}
                </h3>
                {proj.location && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-halcon-blue font-medium">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{proj.location}</span>
                  </p>
                )}
                <p className="mt-3 text-xs sm:text-sm text-steel-600 leading-relaxed flex-1">
                  {proj.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Screen Project Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-halcon-deep/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-halcon-cyan/30"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-halcon-deep/85 text-white hover:bg-halcon-blue flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length)}
                  aria-label="Previous project"
                  className="absolute left-3 top-1/3 z-10 w-10 h-10 rounded-full bg-halcon-deep/80 text-white hover:bg-halcon-blue flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i + 1) % filtered.length)}
                  aria-label="Next project"
                  className="absolute right-3 top-1/3 z-10 w-10 h-10 rounded-full bg-halcon-deep/80 text-white hover:bg-halcon-blue flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="bg-halcon-deep max-h-[60vh] overflow-hidden flex items-center justify-center">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full max-h-[60vh] object-contain"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-halcon-blue uppercase tracking-wider">
                  <span>{activeProject.category}</span>
                  <span>&bull;</span>
                  <span>{activeProject.location}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-steel-900 mt-1">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-steel-600 mt-1.5 leading-relaxed">
                  {activeProject.description}
                </p>
              </div>
              {onOpenQuote && (
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(null)
                    onOpenQuote()
                  }}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-halcon-blue to-halcon-glow text-white text-xs font-bold px-5 py-3 rounded-full shadow-md"
                >
                  <span>Request Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
