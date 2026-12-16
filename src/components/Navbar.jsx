import React, { useState } from 'react'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function Navbar({ onOpenQuote }) {
  const { content } = useSiteContent()
  const company = content.company
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const aboutLinks = [
    { label: 'Vision & Mission', href: '#identity' },
    { label: 'Our Value Proposition', href: '#value-proposition' },
    { label: 'Our Story (Est. 1974)', href: '#our-story' },
    { label: 'Leadership & Heritage', href: '#our-story' },
  ]

  const serviceLinks = [
    { label: 'Civil, Roads & Bridges', href: '#disciplines' },
    { label: 'Marine, Foundations & Oil/Gas', href: '#disciplines' },
    { label: 'Buildings, Steel & EPC', href: '#disciplines' },
    { label: 'All 17 Core Competences', href: '#competences' },
  ]

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="bg-gradient-to-b from-halcon-deep/90 via-halcon-deep/55 to-transparent">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group shrink-0">
            <img
              src="./halcon-logo.png"
              alt="HALCON Engineers & Builders"
              className="h-11 sm:h-12 w-auto object-contain rounded-md shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white">
            <a
              href="#home"
              className="relative py-1 hover:text-steel-200 transition-colors flex flex-col items-center"
            >
              <span>Home</span>
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-steel-300" />
            </a>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 py-1 hover:text-steel-200 transition-colors"
                onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
              >
                <span>About Us</span>
                <ChevronDown className="w-4 h-4 text-steel-300" />
              </button>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-2 w-56">
                  <div className="bg-white text-steel-800 rounded-xl shadow-xl border border-steel-200 py-2 overflow-hidden">
                    {aboutLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-sm hover:bg-halcon-ice hover:text-halcon-blue transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className="flex items-center gap-1 py-1 hover:text-steel-200 transition-colors"
                onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 text-steel-300" />
              </button>
              {openDropdown === 'services' && (
                <div className="absolute left-0 top-full pt-2 w-64">
                  <div className="bg-white text-steel-800 rounded-xl shadow-xl border border-steel-200 py-2 overflow-hidden">
                    {serviceLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-sm hover:bg-halcon-ice hover:text-halcon-blue transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#disciplines" className="py-1 hover:text-steel-200 transition-colors">
              Disciplines
            </a>

            <a href="#faq" className="py-1 hover:text-steel-200 transition-colors">
              FAQ
            </a>

            <a href="#contact" className="py-1 hover:text-steel-200 transition-colors">
              Contact
            </a>
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${(company.phone || '').replace(/[^+\d]/g, '')}`}
              className="text-xs font-medium text-steel-200 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{company.phone}</span>
            </a>
            <button
              type="button"
              onClick={onOpenQuote}
              className="bg-white text-halcon-navy font-semibold text-sm px-5 py-2.5 rounded shadow-md hover:bg-steel-100 hover:scale-[1.03] transition-all duration-300"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm text-white border border-white/20"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-halcon-deep/95 backdrop-blur-md border-b border-white/10 px-6 py-5 space-y-3 text-white shadow-2xl">
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium border-b border-white/10"
          >
            Home
          </a>
          <a
            href="#identity"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium border-b border-white/10"
          >
            Vision & Mission
          </a>
          <a
            href="#our-story"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium border-b border-white/10"
          >
            Our Story
          </a>
          <a
            href="#disciplines"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium border-b border-white/10"
          >
            Disciplines & 17 Competences
          </a>
          <a
            href="#faq"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium border-b border-white/10"
          >
            FAQ
          </a>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium border-b border-white/10"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenQuote()
            }}
            className="w-full mt-2 bg-white text-halcon-navy font-semibold text-sm px-5 py-3 rounded-lg shadow"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  )
}
