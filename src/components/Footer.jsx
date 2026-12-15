import React from 'react'
import { MapPin, Phone, Clock, ArrowUpRight, Linkedin, Facebook, Globe } from 'lucide-react'
import { COMPANY_INFO } from '../data/halconData'

export default function Footer({ onOpenQuote }) {
  return (
    <footer
      id="contact"
      className="relative bg-halcon-deep bg-blueprint-grid text-white pt-16 pb-8 overflow-hidden"
    >
      {/* Subtle architectural top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-halcon-blue via-steel-300 to-halcon-blue" />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Socials */}
          <div>
            <img
              src="./halcon-logo.png"
              alt="HALCON Engineers & Builders"
              className="h-12 w-auto object-contain rounded-md shadow-md mb-5"
            />
            <p className="text-sm text-steel-300 leading-relaxed">
              {COMPANY_INFO.fullName} ({COMPANY_INFO.acronym}) — civil, structural, mechanical,
              electrical, industrial, and marine engineering &amp; construction excellence since{' '}
              {COMPANY_INFO.established}.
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
              Head Office
            </h3>
            <div className="flex items-start gap-3 text-sm text-steel-300 leading-relaxed">
              <MapPin className="w-4 h-4 text-steel-300 shrink-0 mt-1" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-start gap-3 text-xs text-steel-400 mt-4">
              <Clock className="w-4 h-4 text-steel-400 shrink-0 mt-0.5" />
              <span>Mon – Fri: 8:00 AM – 5:00 PM (WAT)</span>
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
                <a href="#disciplines" className="hover:text-white transition-colors">
                  Structural Steel &amp; High-Rise Buildings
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
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-steel-300" />
                <span>{COMPANY_INFO.phone}</span>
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

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-steel-400">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.fullName} ({COMPANY_INFO.acronym}). All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#identity" className="hover:text-white transition-colors">
              Safety &amp; Quality Policy
            </a>
            <a href="#competences" className="hover:text-white transition-colors">
              Core Competences
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
