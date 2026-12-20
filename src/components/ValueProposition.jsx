import React from 'react'
import { Landmark, Layers, Ruler, Anchor, ShieldCheck } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

const ICONS = {
  landmark: Landmark,
  layers: Layers,
  ruler: Ruler,
  anchor: Anchor,
  shield: ShieldCheck,
}

export default function ValueProposition() {
  const { content } = useSiteContent()
  const items = content.valuePropositions || []

  return (
    <section id="value-proposition" className="relative pt-2 pb-8">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="bg-white/95 rounded-2xl shadow-sm border border-steel-200 px-6 sm:px-8 py-6">
          <div className="text-center mb-5">
            <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-[0.14em] text-halcon-navy">
              Our Value Proposition
            </h2>
            <div className="mx-auto mt-2 h-0.5 w-40 bg-halcon-blue rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {items.map((item) => {
              const IconComponent = ICONS[item.icon] || ShieldCheck
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-steel-200 p-4 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-halcon-ice text-halcon-blue flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-steel-800 leading-snug">
                    {item.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
