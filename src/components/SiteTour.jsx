import React, { useState, useEffect } from 'react'
import { Compass, ArrowUp, X, ChevronRight, ChevronLeft } from 'lucide-react'

const TOUR_KEY = 'halcon_site_tour_seen_v1'

const STEPS = [
  {
    id: 'identity',
    title: 'Vision, Mission & Values',
    text: 'Explore HALCON’s founding engineering principles and request a technical proposal directly.',
  },
  {
    id: 'our-story',
    title: '50+ Years of Heritage',
    text: 'Incorporated in 1974 in Enugu, delivering civil, structural, industrial, and marine works.',
  },
  {
    id: 'disciplines',
    title: '17 Core Competences',
    text: 'Filter our 17 specialized competences across Civil, Marine/Oil & Gas, and Turnkey EPC.',
  },
  {
    id: 'projects-gallery',
    title: 'Past Projects Archive',
    text: 'Search our engineering photo archive showcasing real field execution across terrains.',
  },
  {
    id: 'faq',
    title: 'Technical FAQs & Contact',
    text: 'Find answers about tenders, swamp/offshore capability, and our Enugu Head Office.',
  },
]

export default function SiteTour() {
  const [active, setActive] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [dockTop, setDockTop] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    try {
      if (!localStorage.getItem(TOUR_KEY)) {
        const t = setTimeout(() => setActive(true), 1200)
        return () => clearTimeout(t)
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    if (!active) return
    const step = STEPS[stepIdx]
    const el = document.getElementById(step.id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('ring-4', 'ring-halcon-blue/70', 'ring-offset-2')
      const rect = el.getBoundingClientRect()
      setDockTop(rect.top > window.innerHeight * 0.45)
      return () => {
        el.classList.remove('ring-4', 'ring-halcon-blue/70', 'ring-offset-2')
      }
    }
  }, [active, stepIdx])

  const closeTour = () => {
    setActive(false)
    try {
      localStorage.setItem(TOUR_KEY, '1')
    } catch {
      // ignore
    }
  }

  return (
    <>
      {active && (
        <div
          className={`fixed left-4 right-4 sm:left-auto sm:right-6 z-50 sm:w-80 bg-white border-2 border-halcon-navy shadow-[0_5px_0_#0B2A5E] rounded-2xl p-4 transition-all duration-300 ${
            dockTop ? 'top-20' : 'bottom-24'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-halcon-blue">
                Site Tour • {stepIdx + 1} / {STEPS.length}
              </span>
              <h4 className="text-sm font-bold text-halcon-navy mt-0.5">{STEPS[stepIdx].title}</h4>
            </div>
            <button
              type="button"
              onClick={closeTour}
              aria-label="Close tour"
              className="p-1 rounded-lg text-steel-500 hover:bg-steel-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-2 text-xs text-steel-600 leading-relaxed">{STEPS[stepIdx].text}</p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 text-xs font-semibold text-steel-600 hover:text-halcon-navy disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Back
            </button>
            {stepIdx < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStepIdx((i) => i + 1)}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-halcon-blue text-white text-xs font-semibold hover:bg-halcon-navy"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={closeTour}
                className="px-3.5 py-1.5 rounded-full bg-halcon-navy text-white text-xs font-semibold"
              >
                Finish Tour
              </button>
            )}
          </div>
        </div>
      )}

      {/* Docked Bottom-Left Tour + Scroll Top Controls */}
      <div className="fixed bottom-6 left-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setStepIdx(0)
            setActive(true)
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white text-halcon-navy border-2 border-halcon-navy shadow-[0_3px_0_#0B2A5E] text-xs font-bold hover:bg-halcon-ice transition-colors"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Tour</span>
        </button>
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1 px-3 py-2.5 rounded-full bg-halcon-navy text-white border-2 border-halcon-navy shadow-md text-xs font-bold hover:bg-halcon-blue transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </button>
        )}
      </div>
    </>
  )
}
