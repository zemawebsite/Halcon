import React, { useState } from 'react'
import { SiteContentProvider } from './context/SiteContentContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IdentitySection from './components/IdentitySection'
import ValueProposition from './components/ValueProposition'
import StoryMetrics from './components/StoryMetrics'
import ServicesShowcase from './components/ServicesShowcase'
import PastProjectsSection from './components/PastProjectsSection'
import ShowcaseBanner from './components/ShowcaseBanner'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import QuoteModal from './components/QuoteModal'
import FloatingActions from './components/FloatingActions'
import SiteTour from './components/SiteTour'

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false)

  return (
    <SiteContentProvider>
      <div className="min-h-screen bg-white text-steel-900 flex flex-col">
        <Navbar onOpenQuote={() => setQuoteOpen(true)} />
        <main className="flex-1">
          <Hero />
          <IdentitySection onOpenQuote={() => setQuoteOpen(true)} />
          <ValueProposition />
          <StoryMetrics />
          <ServicesShowcase />
          <PastProjectsSection />
          <ShowcaseBanner onOpenQuote={() => setQuoteOpen(true)} />
          <FaqSection />
        </main>
        <Footer onOpenQuote={() => setQuoteOpen(true)} />
        <FloatingActions onOpenQuote={() => setQuoteOpen(true)} />
        <SiteTour />
        <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
      </div>
    </SiteContentProvider>
  )
}
