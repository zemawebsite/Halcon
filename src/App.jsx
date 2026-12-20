import React, { useState } from 'react'
import { SiteContentProvider } from './context/SiteContentContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IdentitySection from './components/IdentitySection'
import ValueProposition from './components/ValueProposition'
import StoryMetrics from './components/StoryMetrics'
import ServicesShowcase from './components/ServicesShowcase'
import StandardsSection from './components/StandardsSection'
import PastProjectsSection from './components/PastProjectsSection'
import ShowcaseBanner from './components/ShowcaseBanner'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import QuoteModal from './components/QuoteModal'
import GalleryModal from './components/GalleryModal'
import FloatingActions from './components/FloatingActions'
import TopoContourBackground from './components/TopoContourBackground'

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)

  return (
    <SiteContentProvider>
      <div className="relative min-h-screen text-steel-900 flex flex-col">
        <TopoContourBackground fixed />
        <Navbar
          onOpenQuote={() => setQuoteOpen(true)}
          onOpenGallery={() => setGalleryOpen(true)}
        />
        <main className="relative z-10 flex-1">
          <Hero />
          <IdentitySection onOpenQuote={() => setQuoteOpen(true)} />
          <ValueProposition />
          <StoryMetrics />
          <ServicesShowcase />
          <StandardsSection onOpenQuote={() => setQuoteOpen(true)} />
          <PastProjectsSection onOpenQuote={() => setQuoteOpen(true)} />
          <ShowcaseBanner onOpenQuote={() => setQuoteOpen(true)} />
          <FaqSection />
        </main>
        <div className="relative z-10">
          <Footer onOpenQuote={() => setQuoteOpen(true)} />
        </div>
        <FloatingActions />
        <GalleryModal
          isOpen={galleryOpen}
          onClose={() => setGalleryOpen(false)}
          onBookConsultation={() => setQuoteOpen(true)}
        />
        <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
      </div>
    </SiteContentProvider>
  )
}
