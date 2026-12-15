import React, { useState } from 'react'
import { MapPin, Phone, Clock, ArrowUpRight, Linkedin, Facebook, Globe, Mail, CheckCircle2 } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'
import { subscribeNewsletter } from '../lib/api'

export default function Footer({ onOpenQuote }) {
  const { content } = useSiteContent()
  const { company, offices } = content
  const [subEmail, setSubEmail] = useState('')
  const [subStatus, setSubStatus] = useState('idle') // idle | loading | done | error
  const [subMsg, setSubMsg] = useState('')

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!subEmail.trim()) return
    setSubStatus('loading')
    try {
      await subscribeNewsletter(subEmail.trim())
      setSubStatus('done')
      setSubMsg('Subscribed! You will receive HALCON engineering dispatches.')
      setSubEmail('')
    } catch (err) {
      setSubStatus('error')
      setSubMsg(err.message || 'Could not subscribe right now.')
    }
  }

  return (
    <footer
      id="contact"
      className="relative bg-halcon-deep bg-blueprint-grid text-white pt-16 pb-8 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-halcon-blue via-steel-300 to-halcon-blue" />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        {/* Newsletter Dispatch Strip */}
        <div className="mb-12 rounded-2xl bg-halcon-navy/85 border border-white/15 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-steel-300">
              Engineering Dispatches
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
              Subscribe to HALCON Project Updates &amp; Technical Briefings
            </h3>
          </div>
          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 sm:w-72">
              <Mail className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-3 rounded-full bg-white text-steel-900 text-sm focus:outline-none focus:ring-2 focus:ring-steel-300"
              />
            </div>
            <button
              type="submit"
              disabled={subStatus === 'loading'}
              className="px-6 py-3 rounded-full bg-halcon-blue hover:bg-halcon-light text-white text-sm font-semibold transition-colors shrink-0 disabled:opacity-60"
            >
              {subStatus === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </div>

        {subStatus === 'done' && (
          <div className="mb-8 flex items-center gap-2 text-xs text-steel-200 bg-halcon-blue/40 border border-steel-300/30 rounded-lg px-4 py-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{subMsg}</span>
          </div>
        )}
        {subStatus === 'error' && (
          <div className="mb-8 text-xs text-red-200 bg-red-900/40 border border-red-400/30 rounded-lg px-4 py-2.5">
            {subMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Socials */}
          <div>
            <img
              src="./halcon-logo.png"
              alt="HALCON Engineers & Builders"
              className="h-12 w-auto object-contain rounded-md shadow-md mb-5"
            />
            <p className="text-sm text-steel-300 leading-relaxed">
              {company.fullName} ({company.acronym}) — civil, structural, mechanical, electrical,
              industrial, and marine engineering &amp; construction excellence since{' '}
              {company.established}.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#home"
                aria-label="Website"
                className="w-9 h-9 rounded-full border border-steel-400/50 flex items-center justify-center text-steel-200 hover:bg-halcon-blue hover:border-halcon-blue hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-steel-400/50 flex items-center justify-center text-steel-200 hover:bg-halcon-blue hover:border-halcon-blue hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-steel-400/50 flex items-center justify-center text-steel-200 hover:bg-halcon-blue hover:border-halcon-blue hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Head Office Address */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-steel-200 mb-4">
              {offices?.[0]?.name || 'Head Office'}
            </h3>
            <div className="flex items-start gap-3 text-sm text-steel-300 leading-relaxed">
              <MapPin className="w-4 h-4 text-steel-300 shrink-0 mt-1" />
              <span>{offices?.[0]?.address || company.address}</span>
            </div>
            <div className="flex items-start gap-3 text-xs text-steel-400 mt-4">
              <Clock className="w-4 h-4 text-steel-400 shrink-0 mt-0.5" />
              <span>{offices?.[0]?.hours || 'Mon – Fri: 8:00 AM – 5:00 PM (WAT)'}</span>
            </div>
          </div>

          {/* Column 3: Core Disciplines */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-steel-200 mb-4">
              Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm text-steel-300">
              <li>
                <a href="#disciplines" className="hover:text-white transition-colors">
                  Civil, Roads &amp; Bridges
                </a>
              </li>
              <li>
                <a href="#disciplines" className="hover:text-white transition-colors">
                  Deep Foundations &amp; Jetties
                </a>
              </li>
              <li>
                <a href="#disciplines" className="hover:text-white transition-colors">
                  Shoreline Protection &amp; Dredging
                </a>
              </li>
              <li>
                <a href="#projects-gallery" className="hover:text-white transition-colors">
                  Past Projects Gallery
                </a>
              </li>
              <li>
                <a href="#competences" className="hover:text-white transition-colors">
                  Oil/Gas Infrastructure &amp; EPC
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-steel-200 mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm text-steel-300">
              <a
                href={`tel:${(company.phone || '').replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-steel-300" />
                <span>{company.phone}</span>
              </a>
              <p className="text-xs text-steel-400 leading-relaxed pt-1">
                Ready to discuss a civil, industrial, marine, or EPC tender? Send our team your
                project brief.
              </p>
              <button
                type="button"
                onClick={onOpenQuote}
                className="mt-2 inline-flex items-center gap-1.5 bg-halcon-blue hover:bg-halcon-light text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-steel-400">
          <p>
            &copy; {new Date().getFullYear()} {company.fullName} ({company.acronym}). All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#identity" className="hover:text-white transition-colors">
              Safety &amp; Quality Policy
            </a>
            <a href="#competences" className="hover:text-white transition-colors">
              Core Competences
            </a>
            <a href="./admin/" className="hover:text-white transition-colors">
              Staff Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
