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
      className="relative bg-halcon-deep bg-blueprint-grid text-white py-20 overflow-hidden"
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Actual HALCON Head Office & Equipment Yard + Executive Leadership */}
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-halcon-deep">
              <img
                src="./images/real/halcon-hq.jpg"
                alt="HALCON Engineering Associates Limited Head Office & Equipment Yard, Enugu"
                className="w-full h-auto object-cover contrast-[1.06] saturate-[1.08] hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="px-5 py-3 bg-halcon-deep/95 border-t border-white/10 flex items-center justify-between text-xs text-steel-300">
                <span className="font-semibold text-white">HALCON Head Office &amp; Equipment Yard</span>
                <span>Km 8, Enugu-Abakaliki Expressway</span>
              </div>
            </div>
            <div className="bg-halcon-deep/90 backdrop-blur-md border border-steel-300/25 rounded-xl px-5 py-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-white/15">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-steel-300 font-semibold">
                    {company.chairmanTitle || 'Chairman / CEO'}
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {company.chairman || 'Engr. Joel O. Onyemelukwe, FNSE'}
                  </p>
                </div>
                <span className="inline-block self-start sm:self-center px-3 py-1 rounded-full bg-gradient-to-r from-halcon-blue to-halcon-glow text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-halcon-glow/25">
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

          {/* Right Column: Chairman's Message / Heritage + Embedded 6-Stat Grid */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-halcon-cyan mb-3">
              {story.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug mb-6">
              {story.heading}
            </h2>

            <div className="space-y-4 text-sm sm:text-[15px] text-steel-200 leading-relaxed text-justify">
              {(story.paragraphs || []).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-10 pt-8 border-t border-white/15">
              {(metrics || []).map((stat) => {
                const IconComponent = ICONS[stat.icon] || Award
                return (
                  <div
                    key={stat.label}
                    className="bg-white/[0.06] hover:bg-white/[0.11] border border-halcon-cyan/20 hover:border-halcon-cyan/45 rounded-xl p-4 transition-all duration-300 backdrop-blur-sm"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-halcon-blue to-halcon-glow text-white flex items-center justify-center mb-3 shadow-md shadow-halcon-glow/20">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="text-2xl font-extrabold text-gradient-cyan tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs text-sky-100/80 mt-1 leading-snug">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Commended Institutional Clients Strip (from Chairman's Message) */}
        {prestigiousClients && prestigiousClients.length > 0 && (
          <div className="mt-16 pt-10 border-t border-white/15">
            <div className="text-center mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-halcon-cyan">
                Trusted &amp; Commended for Satisfactory Service By
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {prestigiousClients.map((client) => (
                <div
                  key={client}
                  className="bg-white/[0.06] border border-halcon-cyan/20 rounded-xl px-4 py-3.5 flex items-center gap-3 hover:bg-white/10 hover:border-halcon-cyan/45 transition-all"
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
