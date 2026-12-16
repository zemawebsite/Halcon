import React from 'react'
import { useSiteContent } from '../context/SiteContentContext'

export default function Hero() {
  const { content } = useSiteContent()
  const { hero } = content

  return (
    <section
      id="home"
      className="relative w-full h-[92vh] min-h-[650px] max-h-[960px] overflow-hidden bg-halcon-deep flex items-center"
    >
      <div className="absolute inset-0">
        <img
          src="./images/hero-bridge.jpg"
          alt="HALCON Civil Engineering Bridge and Highway Infrastructure"
          className="w-full h-full object-cover object-center animate-hero-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-halcon-deep/92 via-halcon-navy/65 to-halcon-deep/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-halcon-deep/85 via-transparent to-halcon-deep/50" />
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-halcon-cyan/15 blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12 w-full pb-24 pt-20">
        <div className="max-w-3xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-halcon-navy/65 backdrop-blur-md border border-halcon-cyan/40 text-sky-100 text-xs font-semibold tracking-[0.18em] uppercase mb-6 shadow-lg shadow-halcon-cyan/10">
            <span className="h-2 w-2 rounded-full bg-halcon-cyan shadow-[0_0_8px_#38BDF8]" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-sm">
            {hero.headline}{' '}
            <span className="text-gradient-cyan">{hero.headlineAccent}</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-steel-200/95 max-w-2xl leading-relaxed font-normal">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-sky-100/90 font-medium">
            {(hero.highlights || []).map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-halcon-cyan shadow-[0_0_6px_#38BDF8]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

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
