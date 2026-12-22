import React, { useState, useEffect } from 'react'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import { useSiteContent } from '../context/SiteContentContext'

const SECTION_TO_NAV = [
  { id: 'home', nav: 'home' },
  { id: 'identity', nav: 'about' },
  { id: 'value-proposition', nav: 'about' },
  { id: 'our-story', nav: 'about' },
  { id: 'disciplines', nav: 'services' },
  { id: 'competences', nav: 'services' },
  { id: 'standards', nav: 'standards' },
  { id: 'projects', nav: 'projects' },
  { id: 'faq', nav: 'faq' },
  { id: 'contact', nav: 'contact' },
]

export default function Navbar({ onOpenQuote, onOpenGallery }) {
  const { content } = useSiteContent()
  const company = content.company
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [activeNav, setActiveNav] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY
      setScrolled(y > 40)

      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0)

      // If near the very bottom of the page, highlight Contact
      if (docHeight > 0 && y >= docHeight - 60) {
        setActiveNav('contact')
        return
      }

      // Find the last section whose top has scrolled past the sticky navbar offset
      let current = 'home'
      const offset = 150
      for (const entry of SECTION_TO_NAV) {
        const el = document.getElementById(entry.id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= offset) {
            current = entry.nav
          }
        }
      }
      setActiveNav(current)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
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

  const ActiveDot = ({ isActive }) => (
    <span
      className={`mt-1 h-1.5 rounded-full transition-all duration-300 ${
        isActive
          ? 'w-5 bg-halcon-cyan opacity-100'
          : 'w-1.5 bg-halcon-cyan opacity-0'
      }`}
    />
  )

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-halcon-deep/95 backdrop-blur-xl border-b border-halcon-cyan/25 shadow-lg'
          : 'bg-gradient-to-b from-halcon-deep/90 via-halcon-deep/50 to-transparent'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <img
            src="https://halcon-api.rojel-nigeria.workers.dev/media/halcon-logo.png"
            alt="HALCON Engineers & Builders"
            decoding="async"
            className="h-10 sm:h-11 w-auto object-contain rounded-md shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Desktop Navigation with Live Scroll-Spy Indicator */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white">
          <a
            href="#home"
            className={`relative py-1 flex flex-col items-center transition-colors ${
              activeNav === 'home' ? 'text-halcon-cyan font-semibold' : 'hover:text-halcon-cyan'
            }`}
          >
            <span>Home</span>
            <ActiveDot isActive={activeNav === 'home'} />
          </a>

          {/* About Us Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('about')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              className={`flex flex-col items-center py-1 transition-colors ${
                activeNav === 'about' ? 'text-halcon-cyan font-semibold' : 'hover:text-halcon-cyan'
              }`}
              onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
            >
              <span className="flex items-center gap-1">
                <span>About Us</span>
                <ChevronDown className="w-4 h-4 text-sky-200" />
              </span>
              <ActiveDot isActive={activeNav === 'about'} />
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
              className={`flex flex-col items-center py-1 transition-colors ${
                activeNav === 'services' ? 'text-halcon-cyan font-semibold' : 'hover:text-halcon-cyan'
              }`}
              onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
            >
              <span className="flex items-center gap-1">
                <span>Services</span>
                <ChevronDown className="w-4 h-4 text-sky-200" />
              </span>
              <ActiveDot isActive={activeNav === 'services'} />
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

          <a
            href="#standards"
            className={`py-1 flex flex-col items-center transition-colors ${
              activeNav === 'standards' ? 'text-halcon-cyan font-semibold' : 'hover:text-halcon-cyan'
            }`}
          >
            <span>Standards</span>
            <ActiveDot isActive={activeNav === 'standards'} />
          </a>

          <a
            href="#projects"
            className={`py-1 flex flex-col items-center transition-colors ${
              activeNav === 'projects' ? 'text-halcon-cyan font-semibold' : 'hover:text-halcon-cyan'
            }`}
          >
            <span>Executed Works</span>
            <ActiveDot isActive={activeNav === 'projects'} />
          </a>

          <button
            type="button"
            onClick={onOpenGallery}
            className="py-1 flex flex-col items-center hover:text-halcon-cyan transition-colors"
          >
            <span>Gallery</span>
            <ActiveDot isActive={false} />
          </button>

          <a
            href="#faq"
            className={`py-1 flex flex-col items-center transition-colors ${
              activeNav === 'faq' ? 'text-halcon-cyan font-semibold' : 'hover:text-halcon-cyan'
            }`}
          >
            <span>FAQ</span>
            <ActiveDot isActive={activeNav === 'faq'} />
          </a>

          <a
            href="#contact"
            className={`py-1 flex flex-col items-center transition-colors ${
              activeNav === 'contact' ? 'text-halcon-cyan font-semibold' : 'hover:text-halcon-cyan'
            }`}
          >
            <span>Contact</span>
            <ActiveDot isActive={activeNav === 'contact'} />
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

      {/* Subtle Luminous Cyan Scroll-Progress Hairline */}
      <div className="w-full h-[2px] bg-white/5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-halcon-blue via-halcon-cyan to-sky-300 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-halcon-deep border-b border-halcon-cyan/25 px-6 py-5 space-y-2.5 text-white shadow-2xl">
          {[
            { label: 'Home', href: '#home', nav: 'home' },
            { label: 'About Us & Vision', href: '#identity', nav: 'about' },
            { label: 'Disciplines & 17 Competences', href: '#disciplines', nav: 'services' },
            { label: 'Category D Standards', href: '#standards', nav: 'standards' },
            { label: 'Executed Works Portfolio', href: '#projects', nav: 'projects' },
            { label: 'FAQ', href: '#faq', nav: 'faq' },
            { label: 'Contact', href: '#contact', nav: 'contact' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between py-2 text-sm font-medium border-b border-white/10 transition-colors ${
                activeNav === link.nav ? 'text-halcon-cyan font-bold' : 'hover:text-halcon-cyan'
              }`}
            >
              <span>{link.label}</span>
              {activeNav === link.nav && (
                <span className="h-2 w-2 rounded-full bg-halcon-cyan" />
              )}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenGallery()
            }}
            className="w-full text-left flex items-center justify-between py-2 text-sm font-medium border-b border-white/10 hover:text-halcon-cyan"
          >
            <span>Gallery (Past Projects)</span>
          </button>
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
