import React, { useState, useEffect } from 'react'
import { X, MapPin, Search, Images, ArrowLeft, Calendar } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function GalleryModal({ isOpen, onClose, onBookConsultation }) {
  const { content } = useSiteContent()
  const projects = content.pastProjects || []
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [focusedProject, setFocusedProject] = useState(null)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (focusedProject) setFocusedProject(null)
        else onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, focusedProject, onClose])

  if (!isOpen) return null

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

  return (
    <div
      className="fixed inset-0 z-50 bg-halcon-deep/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-steel-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-halcon-deep text-white px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-halcon-blue flex items-center justify-center shrink-0">
              <Images className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-halcon-cyan font-bold">
                HALCON Executed Works
              </p>
              <h2 id="gallery-modal-title" className="text-lg sm:text-xl font-extrabold">
                Past Projects Gallery ({projects.length})
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Gallery"
            className="p-2 rounded-lg text-steel-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 bg-steel-50">
          {focusedProject ? (
            <div className="bg-white rounded-2xl border border-steel-200 overflow-hidden shadow-sm">
              <div className="px-5 py-3 border-b border-steel-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setFocusedProject(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-halcon-blue hover:text-halcon-navy"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to All Projects</span>
                </button>
                <span className="text-xs font-bold uppercase text-steel-500">
                  {focusedProject.category}
                </span>
              </div>
              <div className="bg-halcon-deep flex items-center justify-center max-h-[55vh] overflow-hidden">
                <img
                  src={focusedProject.image}
                  alt={focusedProject.title}
                  className="w-full max-h-[55vh] object-contain"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-extrabold text-steel-900">{focusedProject.title}</h3>
                  {focusedProject.location && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-halcon-blue">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{focusedProject.location}</span>
                    </p>
                  )}
                  <p className="mt-3 text-sm text-steel-600 leading-relaxed max-w-2xl">
                    {focusedProject.description}
                  </p>
                </div>
                {onBookConsultation && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onBookConsultation()
                    }}
                    className="shrink-0 inline-flex items-center justify-center gap-2 bg-halcon-blue hover:bg-halcon-navy text-white text-xs font-bold px-5 py-3 rounded-full transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Consultation</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Search & Category Filters */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        selectedCategory === cat
                          ? 'bg-halcon-blue text-white'
                          : 'bg-white text-steel-700 border border-steel-200 hover:border-halcon-blue'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search project gallery..."
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-steel-200 text-xs sm:text-sm text-steel-800 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
              </div>

              {/* Project Cards Grid with Write-Ups */}
              {filtered.length === 0 ? (
                <div className="text-center py-12 text-sm text-steel-500">
                  No matching projects found.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.map((proj) => (
                    <article
                      key={proj.id}
                      onClick={() => setFocusedProject(proj)}
                      className="cursor-pointer bg-white rounded-xl border border-steel-200 overflow-hidden shadow-sm hover:border-halcon-blue transition-colors flex flex-col"
                    >
                      <div className="relative h-48 bg-halcon-deep overflow-hidden">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        {proj.category && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-halcon-deep/90 text-[10px] font-bold text-white">
                            {proj.category}
                          </span>
                        )}
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <h3 className="text-sm sm:text-base font-bold text-steel-900 leading-snug">
                          {proj.title}
                        </h3>
                        {proj.location && (
                          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-halcon-blue">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>{proj.location}</span>
                          </p>
                        )}
                        <p className="mt-2.5 text-xs text-steel-600 leading-relaxed flex-1">
                          {proj.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
