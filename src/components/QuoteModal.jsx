import React, { useState } from 'react'
import { X, CheckCircle2, Send } from 'lucide-react'
import { COMPANY_INFO } from '../data/halconData'

export default function QuoteModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    discipline: 'Civil, Roads & Bridge Construction',
    details: '',
  })

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-halcon-deep/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-steel-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-halcon-navy text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-steel-300 font-semibold">
              {COMPANY_INFO.name} Engineers &amp; Builders
            </p>
            <h3 id="quote-modal-title" className="text-lg font-bold mt-0.5">
              Request a Project Proposal
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-steel-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6">
              <div className="mx-auto w-14 h-14 rounded-full bg-halcon-ice text-halcon-blue flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-steel-900">Inquiry Received</h4>
              <p className="mt-2 text-sm text-steel-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-steel-800">{formData.name}</span>.
                Our engineering team in Enugu will review your brief and follow up promptly. For
                urgent tenders, call{' '}
                <a href={COMPANY_INFO.phoneHref} className="text-halcon-blue font-semibold">
                  {COMPANY_INFO.phone}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 bg-halcon-blue text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-halcon-navy transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-steel-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Engr. / Mr. / Ms."
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-steel-700 mb-1">
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="Company or Agency"
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-steel-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+234..."
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-steel-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-steel-700 mb-1">
                  Engineering Discipline
                </label>
                <select
                  value={formData.discipline}
                  onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                  className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                >
                  <option>Civil, Roads &amp; Bridge Construction</option>
                  <option>Deep/Shallow Foundations, Piles &amp; Jetty</option>
                  <option>Shoreline Protection &amp; Dredging</option>
                  <option>High-Rise, Factory &amp; Residential Buildings</option>
                  <option>Oil &amp; Gas Drilling Pads, Flowlines &amp; Hook-ups</option>
                  <option>Structural Steel &amp; Waste Treatment Plants</option>
                  <option>Full Turnkey EPC Contract Services</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-steel-700 mb-1">
                  Project Scope &amp; Location *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Briefly describe your project location, timeline, and engineering requirements..."
                  className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-halcon-blue hover:bg-halcon-navy text-white font-semibold text-sm py-3 rounded-lg shadow-md flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Submit Engineering Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
