import React from 'react'
import { Calendar, ClipboardCheck, Cpu, Award, Globe, HardHat, CheckCircle2 } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

const ICONS = {
  calendar: Calendar,
  clipboard: ClipboardCheck,
  cpu: Cpu,
  award: Award,
  globe: Globe,
  'hard-hat': HardHat,
}

export default function StoryMetrics() {
  const { content } = useSiteContent()
  const { company, story, metrics, prestigiousClients } = content

  return (
    <section
      id="our-story"
      className="relative bg-halcon-deep bg-blueprint-grid text-white py-14 overflow-hidden"
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Top Row: Perfectly Top-Aligned Landscape Photo + Leadership Card alongside Chairman's Message */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (5 cols): Landscape Head Office Photo + Leadership Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-white/15 bg-halcon-navy">
              <img
                src={story.image || 'https://halcon-api.rojel-nigeria.workers.dev/media/halcon-hq.jpg'}
                alt="HALCON Engineering Associates Limited Head Office & Equipment Yard, Enugu"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover contrast-[1.06] saturate-[1.08]"
              />
              <div className="px-4 py-3 bg-halcon-deep border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-steel-300">
                <span className="font-semibold text-white">HALCON Head Office &amp; Equipment Yard</span>
                <span>Km 8, Enugu-Abakaliki Expressway</span>
              </div>
            </div>

            <div className="bg-halcon-navy/90 border border-white/15 rounded-xl px-5 py-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-white/15">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-steel-300 font-semibold">
                    {company.chairmanTitle || 'Chairman / CEO'}
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {company.chairman || 'Engr. Joel O. Onyemelukwe, FNSE'}
                  </p>
                </div>
                <span className="inline-block self-start sm:self-center px-3 py-1 rounded-full bg-halcon-blue text-[10px] font-bold uppercase tracking-wider text-white">
                  Category D
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-steel-300 font-semibold">
                    {company.managingDirectorFocus || 'Managing Director'}
                  </p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {company.managingDirector}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-steel-300">Offices</p>
                  <p className="text-xs font-medium text-white mt-0.5">Enugu HQ &amp; Abuja FCT</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Chairman's Message Write-Up aligned flush at top */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-halcon-cyan mb-2">
              {story.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug mb-5">
              {story.heading}
            </h2>

            <div className="space-y-3.5 text-sm sm:text-[15px] text-steel-200 leading-relaxed text-justify">
              {(story.paragraphs || []).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Balanced 6-Stat Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-10 pt-8 border-t border-white/15">
          {(metrics || []).map((stat) => {
            const IconComponent = ICONS[stat.icon] || Award
            return (
              <div
                key={stat.label}
                className="bg-white/[0.06] border border-white/15 rounded-xl p-4"
              >
                <div className="w-9 h-9 rounded-lg bg-halcon-blue text-white flex items-center justify-center mb-2.5">
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-sky-100/80 mt-0.5 leading-snug">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Commended Institutional Clients Strip */}
        {prestigiousClients && prestigiousClients.length > 0 && (
          <div className="mt-10 pt-8 border-t border-white/15">
            <div className="text-center mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-halcon-cyan">
                Trusted &amp; Commended for Satisfactory Service By
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {prestigiousClients.map((client) => (
                <div
                  key={client}
                  className="bg-white/[0.06] border border-white/15 rounded-xl px-4 py-3 flex items-center gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-halcon-cyan shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-white leading-snug">
                    {client}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
