import React, { useState } from 'react'
import { X, CheckCircle2, Send } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'
import { submitInquiry } from '../lib/api'

export default function QuoteModal({ isOpen, onClose }) {
  const { content } = useSiteContent()
  const { company, offices } = content
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    discipline: 'Civil, Roads & Bridge Construction',
    terrain: 'Onshore / Land',
    preferredHub: offices?.[0]?.name || 'Enugu Head Office',
    details: '',
  })

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg('')
    try {
      await submitInquiry({
        client_name: formData.name,
        organization: formData.organization,
        contact_info: `${formData.email} • ${formData.phone}`,
        discipline: formData.discipline,
        terrain: formData.terrain,
        preferred_hub: formData.preferredHub,
        notes: formData.details,
      })
      setSubmitted(true)
    } catch (err) {
      setErrorMsg(err.message || 'Unable to submit right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleClose = () => {
    setSubmitted(false)
    setErrorMsg('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-halcon-deep/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-steel-200 overflow-hidden max-h-[92vh] flex flex-col">
        <div className="bg-halcon-navy text-white px-6 py-5 flex items-center justify-between shrink-0">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-steel-300 font-semibold">
              {company.name} {company.tagline}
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

        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-6">
              <div className="mx-auto w-14 h-14 rounded-full bg-halcon-ice text-halcon-blue flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-steel-900">Inquiry Logged</h4>
              <p className="mt-2 text-sm text-steel-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-steel-800">{formData.name}</span>.
                Our engineering desk in Enugu has received your brief and will follow up with
                updates via email. For urgent tenders, call{' '}
                <a
                  href={`tel:${(company.phone || '').replace(/[^+\d]/g, '')}`}
                  className="text-halcon-blue font-semibold"
                >
                  {company.phone}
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
              {errorMsg && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700 font-medium">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-name" className="block text-xs font-semibold text-steel-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="q-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Engr. / Mr. / Ms."
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
                <div>
                  <label htmlFor="q-org" className="block text-xs font-semibold text-steel-700 mb-1">
                    Organization / Company
                  </label>
                  <input
                    id="q-org"
                    name="organization"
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
                  <label htmlFor="q-phone" className="block text-xs font-semibold text-steel-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="q-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+234..."
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
                <div>
                  <label htmlFor="q-email" className="block text-xs font-semibold text-steel-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-discipline" className="block text-xs font-semibold text-steel-700 mb-1">
                    Engineering Discipline
                  </label>
                  <select
                    id="q-discipline"
                    name="discipline"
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
                  <label htmlFor="q-terrain" className="block text-xs font-semibold text-steel-700 mb-1">
                    Terrain / Consultation Mode
                  </label>
                  <select
                    id="q-terrain"
                    name="terrain"
                    value={formData.terrain}
                    onChange={(e) => setFormData({ ...formData, terrain: e.target.value })}
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  >
                    <option>Onshore / Land</option>
                    <option>Swamp / Coastal</option>
                    <option>Offshore / Marine</option>
                    <option>In-Office Consultation (Enugu)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="q-details" className="block text-xs font-semibold text-steel-700 mb-1">
                  Project Scope &amp; Location *
                </label>
                <textarea
                  id="q-details"
                  name="details"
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
                disabled={submitting}
                className="modal-cta-btn w-full bg-halcon-blue hover:bg-halcon-navy text-white font-semibold text-sm py-3 px-4 rounded-lg shadow-md flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>{submitting ? 'Submitting Inquiry...' : 'Submit Engineering Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
