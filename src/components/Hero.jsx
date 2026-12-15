import React from 'react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full h-[92vh] min-h-[650px] max-h-[960px] overflow-hidden bg-halcon-deep flex items-center"
    >
      {/* Full-bleed Architectural Engineering Backdrop with subtle cinematic motion */}
      <div className="absolute inset-0">
        <img
          src="./images/hero-bridge.jpg"
          alt="HALCON Civil Engineering Bridge and Highway Infrastructure"
          className="w-full h-full object-cover object-center animate-hero-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-halcon-deep/85 via-halcon-navy/55 to-halcon-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-halcon-deep/80 via-transparent to-halcon-deep/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12 w-full pb-24 pt-20">
        <div className="max-w-3xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-steel-300/30 text-steel-100 text-xs font-semibold tracking-[0.18em] uppercase mb-6">
            <span className="h-2 w-2 rounded-full bg-steel-200" />
            <span>Est. 1974 &bull; Enugu, Nigeria &bull; Engineers &amp; Builders</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.12] tracking-tight drop-shadow-sm">
            Engineering Infrastructure{' '}
            <span className="text-steel-200">That Endures</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-steel-200/95 max-w-2xl leading-relaxed font-normal">
            Halcon Engineering Associates Limited delivers civil, mechanical, electrical,
            industrial, and marine construction excellence — from highways and bridges to
            complex onshore, swamp, and offshore EPC infrastructure.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-steel-300 font-medium">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-steel-300" />
              Civil &amp; Structural Works
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-steel-300" />
              Roads, Bridges &amp; Jetties
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-steel-300" />
              Turnkey EPC &amp; Oil/Gas Infrastructure
            </span>
          </div>
        </div>
      </div>

      {/* Signature Curved SVG Wave Divider (inspired by mshelhomes.com) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block w-full h-[70px] sm:h-[100px] lg:h-[130px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,42 C320,132 720,12 1080,68 C1260,96 1380,92 1440,78 L1440,130 L0,130 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  )
}
