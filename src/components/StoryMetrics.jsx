import React from 'react'
import { Calendar, ClipboardCheck, Cpu, Award, Globe, HardHat } from 'lucide-react'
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
  const { company, story, metrics } = content

  return (
    <section
      id="our-story"
      className="relative bg-halcon-navy bg-blueprint-grid text-white py-20 overflow-hidden"
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Tall Portrait Architectural Photo */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-[3/4] max-h-[640px] w-full">
              <img
                src="./images/story-engineer.jpg"
                alt="Halcon Civil Engineer overseeing modern high-rise construction"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:left-5 sm:right-5 bg-halcon-deep/90 backdrop-blur-md border border-steel-300/20 rounded-xl px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-steel-300 font-semibold">
                  Leadership
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {company.managingDirector}
                </p>
                <p className="text-xs text-steel-400">
                  {company.managingDirectorFocus || 'Managing Director'}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs uppercase tracking-[0.14em] text-steel-300">Head Office</p>
                <p className="text-xs font-medium text-white mt-0.5">Enugu, Nigeria</p>
              </div>
            </div>
          </div>

          {/* Right Column: Story + Embedded 6-Stat Grid */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-steel-300 mb-3">
              {story.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-6">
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
                    className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-halcon-blue/80 text-steel-200 flex items-center justify-center mb-3">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="text-2xl font-bold text-white tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs text-steel-300 mt-1 leading-snug">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
