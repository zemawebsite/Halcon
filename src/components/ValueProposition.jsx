import React from 'react'
import { Landmark, Layers, Ruler, Anchor, ShieldCheck } from 'lucide-react'
import { VALUE_PROPOSITIONS } from '../data/halconData'

const ICONS = {
  landmark: Landmark,
  layers: Layers,
  ruler: Ruler,
  anchor: Anchor,
  shield: ShieldCheck,
}

export default function ValueProposition() {
  return (
    <section id="value-proposition" className="py-10 bg-white">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="bg-white rounded-2xl shadow-lg border border-steel-100 px-6 sm:px-10 py-12">
          {/* Header with steel-to-cobalt underline rule */}
          <div className="text-center mb-10">
            <h2 className="text-lg sm:text-xl font-bold uppercase tracking-[0.12em] text-halcon-blue">
              Our Value Proposition
            </h2>
            <div className="mx-auto mt-3 h-0.5 w-48 sm:w-60 bg-gradient-to-r from-steel-300 via-halcon-blue to-steel-300 rounded-full" />
          </div>

          {/* 5-Card Horizontal Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {VALUE_PROPOSITIONS.map((item) => {
              const IconComponent = ICONS[item.icon]
              return (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl shadow-md border border-steel-100 p-5 flex items-center gap-4 hover:scale-105 hover:border-halcon-blue/40 hover:shadow-xl transition-all duration-300 cursor-default"
                >
                  <div className="w-11 h-11 rounded-xl bg-steel-100 text-steel-700 group-hover:bg-halcon-blue group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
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
