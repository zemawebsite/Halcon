import React from 'react'

export default function TopoContourBackground({ fixed = false }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${
        fixed ? 'fixed inset-0 z-0' : 'absolute inset-0'
      } overflow-hidden select-none`}
    >
      {/* Crisp architectural ice-blue base tint so white cards have clear depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#EAF2FF] via-[#F4F8FF] to-[#E8F1FF]" />

      {/* Layer 1: Flowing topographical survey elevation waves */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute inset-0 w-[114%] -left-[7%] h-full animate-topo-drift-slow"
      >
        <defs>
          <linearGradient id="topoBlueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D5FD6" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#1D5FD6" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="topoCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#1D5FD6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <path d="M-80,90 C180,15 440,185 740,100 C1040,15 1260,175 1520,85" stroke="url(#topoBlueGrad)" strokeWidth="1.9" />
        <path d="M-80,145 C200,70 460,240 760,155 C1060,70 1280,230 1520,140" stroke="url(#topoCyanGrad)" strokeWidth="1.6" />
        <path d="M-80,205 C220,130 480,300 780,215 C1080,130 1300,290 1520,200" stroke="url(#topoBlueGrad)" strokeWidth="1.4" />
        <path d="M-80,320 C210,240 490,410 790,325 C1090,240 1290,395 1520,315" stroke="url(#topoCyanGrad)" strokeWidth="1.8" />
        <path d="M-80,380 C225,300 505,470 805,385 C1105,300 1305,455 1520,375" stroke="url(#topoBlueGrad)" strokeWidth="1.5" />
        <path d="M-80,445 C240,365 520,535 820,450 C1120,365 1320,520 1520,440" stroke="url(#topoCyanGrad)" strokeWidth="1.4" />
        <path d="M-80,575 C230,490 520,655 830,570 C1130,485 1310,635 1520,560" stroke="url(#topoBlueGrad)" strokeWidth="1.8" />
        <path d="M-80,640 C250,555 540,720 850,635 C1150,550 1330,700 1520,625" stroke="url(#topoCyanGrad)" strokeWidth="1.5" />
        <path d="M-80,760 C270,685 560,835 870,755 C1170,675 1350,810 1520,745" stroke="url(#topoBlueGrad)" strokeWidth="1.7" />
        <path d="M-80,825 C285,750 575,900 885,820 C1185,740 1365,875 1520,810" stroke="url(#topoCyanGrad)" strokeWidth="1.4" />
      </svg>

      {/* Layer 2: Counter-drifting concentric civil survey elevation rings */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full animate-topo-drift-reverse"
      >
        <g stroke="#1D5FD6" strokeOpacity="0.2" strokeWidth="1.4">
          <ellipse cx="180" cy="230" rx="250" ry="130" transform="rotate(-14 180 230)" />
          <ellipse cx="180" cy="230" rx="190" ry="96" transform="rotate(-14 180 230)" />
          <ellipse cx="180" cy="230" rx="130" ry="64" transform="rotate(-14 180 230)" />
          <ellipse cx="180" cy="230" rx="72" ry="34" transform="rotate(-14 180 230)" />
        </g>

        <g stroke="#0EA5E9" strokeOpacity="0.24" strokeWidth="1.4">
          <ellipse cx="1260" cy="460" rx="280" ry="145" transform="rotate(12 1260 460)" />
          <ellipse cx="1260" cy="460" rx="215" ry="108" transform="rotate(12 1260 460)" />
          <ellipse cx="1260" cy="460" rx="150" ry="72" transform="rotate(12 1260 460)" />
          <ellipse cx="1260" cy="460" rx="85" ry="38" transform="rotate(12 1260 460)" />
        </g>

        <g stroke="#1D5FD6" strokeOpacity="0.18" strokeWidth="1.3">
          <ellipse cx="320" cy="760" rx="230" ry="110" transform="rotate(-8 320 760)" />
          <ellipse cx="320" cy="760" rx="160" ry="74" transform="rotate(-8 320 760)" />
          <ellipse cx="320" cy="760" rx="95" ry="42" transform="rotate(-8 320 760)" />
        </g>

        {/* Subtle survey crosshairs */}
        <g stroke="#1D5FD6" strokeOpacity="0.28" strokeWidth="1.3">
          <path d="M92 96h12M98 90v12" />
          <path d="M1340 140h12M1346 134v12" />
          <path d="M118 612h12M124 606v12" />
          <path d="M1318 748h12M1324 742v12" />
        </g>
      </svg>
    </div>
  )
}
