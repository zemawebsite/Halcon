import React, { useState, useEffect } from 'react'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

export default function Navbar({ onOpenQuote }) {
  const { content } = useSiteContent()
  const company = content.company
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const aboutLinks = [
    { label: 'Vision & Mission', href: '#identity' },
    { label: 'Our Value Proposition', href: '#value-proposition' },
    { label: "Chairman's Message (Est. 1974)", href: '#our-story' },
    { label: 'Category D Standards & Process', href: '#standards' },
  ]

  const serviceLinks = [
    { label: 'Institutional & Academic Buildings', href: '#disciplines' },
    { label: 'Civil Works, Gateways & Highways', href: '#disciplines' },
    { label: 'Heavy Equipment, Marine & EPC', href: '#disciplines' },
    { label: 'All 17 Core Competences', href: '#competences' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-halcon-deep/92 backdrop-blur-xl border-b border-halcon-cyan/20 shadow-lg shadow-halcon-deep/40'
          : 'bg-gradient-to-b from-halcon-deep/90 via-halcon-deep/50 to-transparent'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <img
            src="./halcon-logo.png"
            alt="HALCON Engineers & Builders"
            className="h-10 sm:h-11 w-auto object-contain rounded-md shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white">
          <a
            href="#home"
            className="relative py-1 hover:text-halcon-cyan transition-colors flex flex-col items-center"
          >
            <span>Home</span>
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-halcon-cyan shadow-[0_0_6px_#38BDF8]" />
          </a>

          {/* About Us Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('about')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              className="flex items-center gap-1 py-1 hover:text-halcon-cyan transition-colors"
              onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
            >
              <span>About Us</span>
              <ChevronDown className="w-4 h-4 text-sky-200" />
            </button>
            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full pt-2 w-60">
                <div className="bg-white text-steel-800 rounded-xl shadow-2xl border border-steel-200 py-2 overflow-hidden">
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
              className="flex items-center gap-1 py-1 hover:text-halcon-cyan transition-colors"
              onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
            >
              <span>Services</span>
              <ChevronDown className="w-4 h-4 text-sky-200" />
            </button>
            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-64">
                <div className="bg-white text-steel-800 rounded-xl shadow-2xl border border-steel-200 py-2 overflow-hidden">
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

          <a href="#projects" className="py-1 hover:text-halcon-cyan transition-colors">
            Executed Works
          </a>

          <a href="#standards" className="py-1 hover:text-halcon-cyan transition-colors">
            Standards
          </a>

          <a href="#faq" className="py-1 hover:text-halcon-cyan transition-colors">
            FAQ
          </a>

          <a href="#contact" className="py-1 hover:text-halcon-cyan transition-colors">
            Contact
          </a>
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${(company.phone || '').replace(/[^+\d]/g, '')}`}
            className="text-xs font-medium text-sky-100 hover:text-halcon-cyan flex items-center gap-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-halcon-cyan" />
            <span>{company.phone}</span>
          </a>
          <button
            type="button"
            onClick={onOpenQuote}
            className="bg-gradient-to-r from-white to-sky-50 text-halcon-navy font-bold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.03] transition-all duration-300"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm text-white border border-halcon-cyan/30"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-halcon-deep/98 backdrop-blur-xl border-b border-halcon-cyan/25 px-6 py-5 space-y-3 text-white shadow-2xl">
          {[
            { label: 'Home', href: '#home' },
            { label: 'Vision & Mission', href: '#identity' },
            { label: "Chairman's Message", href: '#our-story' },
            { label: 'Disciplines & 17 Competences', href: '#disciplines' },
            { label: 'Category D Standards', href: '#standards' },
            { label: 'Executed Works Portfolio', href: '#projects' },
            { label: 'FAQ', href: '#faq' },
            { label: 'Contact', href: '#contact' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium border-b border-white/10 hover:text-halcon-cyan"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenQuote()
            }}
            className="w-full mt-2 bg-gradient-to-r from-halcon-blue to-halcon-glow text-white font-semibold text-sm px-5 py-3 rounded-lg shadow"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  )
}
