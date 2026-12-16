import React from 'react'
import { Landmark, Layers, Ruler, Anchor, ShieldCheck } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'
import TopoContourBackground from './TopoContourBackground'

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
    <section id="value-proposition" className="relative py-12 overflow-hidden">
      <TopoContourBackground variant="subtle" />
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl shadow-halcon-navy/10 border border-white px-6 sm:px-10 py-12">
          <div className="text-center mb-10">
            <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-[0.14em] text-gradient-sapphire">
              Our Value Proposition
            </h2>
            <div className="mx-auto mt-3 h-1 w-48 sm:w-60 bg-gradient-to-r from-transparent via-halcon-cyan to-transparent rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {items.map((item) => {
              const IconComponent = ICONS[item.icon] || ShieldCheck
              return (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl shadow-md border border-steel-100 p-5 flex items-center gap-4 hover:scale-105 hover:border-halcon-blue/40 hover:shadow-xl transition-all duration-300 cursor-default"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-50 text-halcon-blue group-hover:bg-gradient-to-br group-hover:from-halcon-blue group-hover:to-halcon-glow group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-steel-800 group-hover:text-halcon-blue transition-colors duration-300 leading-snug">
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
