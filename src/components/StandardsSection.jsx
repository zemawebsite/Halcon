import React from 'react'
import { ShieldCheck, Truck, FileCheck2, Landmark, ArrowRight } from 'lucide-react'

const PILLARS = [
  {
    icon: FileCheck2,
    badge: 'Federal Classification',
    title: 'Category D Works Registration',
    description:
      'Registered in the highest category for civil engineering and building contract works with the Federal Ministry of Works, State Governments, Federal Parastatals, and multinational oil companies.',
  },
  {
    icon: Truck,
    badge: 'Direct Plant Ownership',
    title: 'In-House Heavy Equipment Fleet',
    description:
      'Adequate heavy earthmoving machinery, graders, compactors, piling rigs, concrete batching plants, and transport logistics stationed at our Km 8 Enugu yard for rapid nationwide mobilization.',
  },
  {
    icon: ShieldCheck,
    badge: 'Zero-Compromise HSE',
    title: 'Quality, Safety & Environment',
    description:
      'Strict geotechnical verification, reinforced structural testing, oil-spill containment bunds, hydraulic drainage engineering, and certified environmental waste management compliance.',
  },
  {
    icon: Landmark,
    badge: '50+ Years Integrity',
    title: 'Fiscal Discipline & Turnkey EPC',
    description:
      'Impeccable reputation with commercial bankers and public institutions since 1974 — combining modern engineering technology with disciplined, on-schedule delivery.',
  },
]

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Site Survey & Geotechnical Study',
    detail: 'Topographical mapping, soil testing, environmental assessment, and feasibility analysis.',
  },
  {
    step: '02',
    title: 'Engineering Design & BOQ',
    detail: 'Structural, civil, mechanical & electrical drawings with transparent cost engineering.',
  },
  {
    step: '03',
    title: 'Mobilization & Category D Execution',
    detail: 'Deployment of HALCON heavy plant, certified site engineers, and QA/QC supervision.',
  },
  {
    step: '04',
    title: 'Testing, Commissioning & Handover',
    detail: 'Load verification, regulatory sign-off, as-built documentation, and facility support.',
  },
]

export default function StandardsSection({ onOpenQuote }) {
  return (
    <section id="standards" className="relative bg-steel-50 py-20 border-t border-steel-200/80">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-halcon-blue">
              Engineering Standards &amp; Capacity
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-steel-900">
              Engineered for High-Specification &amp; Mega Projects
            </h2>
            <p className="mt-3 text-sm text-steel-600 leading-relaxed">
              Every HALCON contract is backed by Category D federal standing, owned heavy
              construction machinery, and five decades of proven institutional delivery.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenQuote}
            className="self-start lg:self-auto inline-flex items-center gap-2 bg-gradient-to-r from-halcon-blue to-halcon-glow text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-md shadow-halcon-blue/25 hover:shadow-lg transition-all"
          >
            <span>Discuss a Tender or Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Execution Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl border border-steel-200/90 p-6 shadow-sm hover:shadow-xl hover:border-halcon-cyan/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-halcon-blue to-halcon-glow text-white flex items-center justify-center shadow-md shadow-halcon-blue/25 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-halcon-blue">
                  {pillar.badge}
                </span>
                <h3 className="text-base font-bold text-steel-900 mt-1">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-steel-600 leading-relaxed mt-2.5">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* 4-Stage Turnkey Delivery Process Strip */}
        <div className="rounded-2xl bg-halcon-deep bg-blueprint-grid text-white p-7 sm:p-10 border border-halcon-cyan/20 shadow-xl">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-halcon-cyan">
              Turnkey Project Methodology
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
              From Site Mobilization to Final Commissioning
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white/[0.06] border border-halcon-cyan/20 rounded-xl p-5 hover:bg-white/10 transition-colors"
              >
                <span className="text-2xl font-extrabold text-gradient-cyan">{item.step}</span>
                <h4 className="text-sm font-bold text-white mt-2">{item.title}</h4>
                <p className="text-xs text-sky-100/80 leading-relaxed mt-2">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
