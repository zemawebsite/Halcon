import React, { useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function PastProjectsSection() {
  const { content } = useSiteContent()
  const projects = content.pastProjects || []
  const [query, setQuery] = useState('')

  const filtered = projects.filter((p) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      (p.title || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.location || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q)
    )
  })

  if (projects.length === 0) return null

  return (
    <section id="projects-gallery" className="bg-steel-50 py-16 border-t border-steel-200/70">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-halcon-blue">
              Project Archive
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-steel-900">
              Past Projects &amp; Field Execution
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, locations..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-steel-300 bg-white text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="bg-white rounded-xl overflow-hidden shadow-md border border-steel-200/80 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-48 overflow-hidden bg-halcon-deep">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-halcon-ice text-halcon-blue text-[11px] font-semibold mb-2">
                  {proj.category}
                </span>
                <h3 className="text-base font-bold text-steel-900 leading-snug">{proj.title}</h3>
                {proj.location && (
                  <p className="mt-1.5 text-xs text-steel-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-halcon-blue shrink-0" />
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
      </div>
    </section>
  )
}
