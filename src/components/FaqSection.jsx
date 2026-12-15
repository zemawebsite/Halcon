import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_ITEMS } from '../data/halconData'

export default function FaqSection() {
  const [openIds, setOpenIds] = useState(
    FAQ_ITEMS.filter((item) => item.defaultOpen).map((item) => item.id),
  )

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  return (
    <section id="faq" className="bg-steel-50 py-16 border-t border-steel-200/70">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Header with signature Caveat script eyebrow (in Halcon cobalt blue) */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-script text-3xl sm:text-4xl font-bold text-halcon-blue tracking-wide">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="mt-3 text-sm text-steel-600 leading-relaxed">
            Key answers about Halcon Engineering Associates Limited’s capabilities, project
            delivery model, and how to engage our engineering team.
          </p>
        </div>

        {/* 2-Column FAQ Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id)
            return (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm border border-steel-200/80 overflow-hidden transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-4 bg-steel-100/75 hover:bg-steel-100 flex items-center justify-between gap-4 text-left transition-colors"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-steel-900 leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-halcon-blue shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 py-5 text-sm text-steel-600 leading-relaxed bg-white border-t border-steel-100">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
