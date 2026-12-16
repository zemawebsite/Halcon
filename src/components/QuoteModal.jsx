import React, { useState } from 'react'
import { X, CheckCircle2, Send, Calendar, FileText } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'
import { halconApi } from '../lib/api'

export default function QuoteModal({ isOpen, onClose }) {
  const { content } = useSiteContent()
  const { company, offices } = content
  const officeOptions =
    offices && offices.length > 0
      ? offices.map((o) => o.name)
      : ['Enugu Head Office', 'Abuja Satellite Office']

  const [mode, setMode] = useState('consultation') // 'consultation' | 'brief'
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    discipline: 'Civil, Roads & Bridge Construction',
    terrain: 'Land / Urban Site',
    preferredHub: officeOptions[0],
    appointmentDate: '',
    appointmentTime: '10:00 AM',
    details: '',
  })

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg('')
    try {
      const terrainSummary =
        mode === 'consultation'
          ? `Appointment • ${formData.appointmentDate || 'Flexible Date'} at ${formData.appointmentTime}`
          : formData.terrain

      await halconApi.submitInquiry({
        client_name: formData.name,
        organization: formData.organization,
        contact_info: `${formData.email} • ${formData.phone}`,
        discipline:
          mode === 'consultation'
            ? `Consultation: ${formData.discipline}`
            : formData.discipline,
        terrain: terrainSummary,
        preferred_hub: formData.preferredHub,
        notes: formData.details,
      })
      setSubmitted(true)
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit request right now. Please try again.')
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
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-steel-200">
        <div className="bg-halcon-navy text-white px-6 py-5 flex items-center justify-between sticky top-0 z-10">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-steel-300 font-semibold">
              {company.name} {company.tagline}
            </p>
            <h3 id="quote-modal-title" className="text-lg font-bold mt-0.5">
              {mode === 'consultation'
                ? 'Book Appointment & Consultation'
                : 'Request a Project Proposal'}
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

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6">
              <div className="mx-auto w-14 h-14 rounded-full bg-halcon-ice text-halcon-blue flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-steel-900">
                {mode === 'consultation' ? 'Consultation Booked' : 'Project Brief Received'}
              </h4>
              <p className="mt-2 text-sm text-steel-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-steel-800">{formData.name}</span>.
                Our engineering desk at{' '}
                <span className="font-semibold text-steel-800">{formData.preferredHub}</span> has
                received your request and will send confirmation &amp; updates to{' '}
                <span className="font-semibold text-steel-800">{formData.email}</span>. For urgent
                inquiries, call{' '}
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
              {/* Mode Switcher */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-steel-100 border border-steel-200">
                <button
                  type="button"
                  onClick={() => setMode('consultation')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    mode === 'consultation'
                      ? 'bg-halcon-navy text-white shadow'
                      : 'text-steel-600 hover:text-halcon-navy'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>Book Consultation</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('brief')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    mode === 'brief'
                      ? 'bg-halcon-navy text-white shadow'
                      : 'text-steel-600 hover:text-halcon-navy'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>Project Quote</span>
                </button>
              </div>

              {errorMsg && (
                <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3">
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
                    placeholder="0803..."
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
                  <label htmlFor="q-hub" className="block text-xs font-semibold text-steel-700 mb-1">
                    Preferred Office
                  </label>
                  <select
                    id="q-hub"
                    name="preferredHub"
                    value={formData.preferredHub}
                    onChange={(e) => setFormData({ ...formData, preferredHub: e.target.value })}
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  >
                    {officeOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {mode === 'consultation' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-date" className="block text-xs font-semibold text-steel-700 mb-1">
                      Preferred Appointment Date *
                    </label>
                    <input
                      id="q-date"
                      name="appointmentDate"
                      type="date"
                      required
                      value={formData.appointmentDate}
                      onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                      className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-time" className="block text-xs font-semibold text-steel-700 mb-1">
                      Preferred Time
                    </label>
                    <select
                      id="q-time"
                      name="appointmentTime"
                      value={formData.appointmentTime}
                      onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
                      className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                    >
                      <option>09:00 AM</option>
                      <option>10:00 AM</option>
                      <option>11:30 AM</option>
                      <option>01:00 PM</option>
                      <option>02:30 PM</option>
                      <option>04:00 PM</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div>
                  <label htmlFor="q-terrain" className="block text-xs font-semibold text-steel-700 mb-1">
                    Site Terrain / Environment
                  </label>
                  <select
                    id="q-terrain"
                    name="terrain"
                    value={formData.terrain}
                    onChange={(e) => setFormData({ ...formData, terrain: e.target.value })}
                    className="w-full rounded-lg border border-steel-300 px-3.5 py-2.5 text-sm text-steel-900 bg-white focus:outline-none focus:ring-2 focus:ring-halcon-blue"
                  >
                    <option>Land / Urban Site</option>
                    <option>Swamp / Riverine Terrain</option>
                    <option>Offshore / Marine</option>
                    <option>Industrial / Factory Plant</option>
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="q-details" className="block text-xs font-semibold text-steel-700 mb-1">
                  {mode === 'consultation'
                    ? 'Consultation Purpose & Project Summary *'
                    : 'Project Scope & Location *'}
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
                className="mobile-modal-btn w-full bg-halcon-blue hover:bg-halcon-navy text-white font-semibold text-sm py-3 px-4 rounded-lg shadow-md flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>
                  {submitting
                    ? 'Submitting...'
                    : mode === 'consultation'
                      ? 'Confirm Appointment & Consultation'
                      : 'Submit Project Proposal Request'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
