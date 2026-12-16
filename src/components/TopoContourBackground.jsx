import React from 'react'

export default function TopoContourBackground({ variant = 'default' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Soft luminous ice-sapphire atmospheric wash so white cards pop cleanly */}
      <div
        className={`absolute inset-0 ${
          variant === 'subtle'
            ? 'bg-gradient-to-b from-[#F4F8FF] via-white to-[#F2F7FF]'
            : 'bg-gradient-to-b from-[#EFF6FF] via-[#F7FAFF] to-[#EEF5FF]'
        }`}
      />

      {/* Soft drifting radial light pools */}
      <div className="absolute -top-24 left-[10%] w-[420px] h-[420px] rounded-full bg-halcon-cyan/15 blur-3xl animate-topo-drift-slow" />
      <div className="absolute bottom-[-80px] right-[8%] w-[460px] h-[460px] rounded-full bg-halcon-blue/10 blur-3xl animate-topo-drift-reverse" />

      {/* Layer 1: Wide flowing topographical elevation waves */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute inset-0 w-[112%] -left-[6%] h-full opacity-90 animate-topo-drift-slow"
      >
        <defs>
          <linearGradient id="topoBlueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D5FD6" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1D5FD6" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="topoCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.24" />
            <stop offset="50%" stopColor="#1D5FD6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        <path
          d="M-60,120 C180,40 420,210 720,130 C1020,50 1240,200 1500,110"
          stroke="url(#topoBlueGrad)"
          strokeWidth="1.6"
        />
        <path
          d="M-60,165 C200,85 430,255 730,175 C1030,95 1250,245 1500,155"
          stroke="url(#topoCyanGrad)"
          strokeWidth="1.4"
        />
        <path
          d="M-60,215 C220,135 450,305 745,225 C1045,145 1265,290 1500,205"
          stroke="url(#topoBlueGrad)"
          strokeWidth="1.2"
        />
        <path
          d="M-60,360 C210,275 490,445 780,355 C1070,265 1260,415 1500,335"
          stroke="url(#topoCyanGrad)"
          strokeWidth="1.5"
        />
        <path
          d="M-60,410 C225,325 505,495 795,405 C1085,315 1275,465 1500,385"
          stroke="url(#topoBlueGrad)"
          strokeWidth="1.3"
        />
        <path
          d="M-60,465 C240,380 520,545 810,455 C1100,365 1290,515 1500,435"
          stroke="url(#topoCyanGrad)"
          strokeWidth="1.1"
        />
        <path
          d="M-60,590 C260,515 540,660 850,585 C1150,510 1310,635 1500,565"
          stroke="url(#topoBlueGrad)"
          strokeWidth="1.4"
        />
        <path
          d="M-60,640 C275,565 555,705 865,630 C1165,555 1325,680 1500,615"
          stroke="url(#topoCyanGrad)"
          strokeWidth="1.1"
        />
      </svg>

      {/* Layer 2: Counter-drifting concentric civil elevation contour rings */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full animate-topo-drift-reverse"
      >
        {/* Left elevation hill contour rings */}
        <g stroke="#1D5FD6" strokeOpacity="0.13" strokeWidth="1.2">
          <ellipse cx="170" cy="240" rx="220" ry="120" transform="rotate(-14 170 240)" />
          <ellipse cx="170" cy="240" rx="165" ry="86" transform="rotate(-14 170 240)" />
          <ellipse cx="170" cy="240" rx="110" ry="54" transform="rotate(-14 170 240)" />
          <ellipse cx="170" cy="240" rx="58" ry="26" transform="rotate(-14 170 240)" />
        </g>

        {/* Right elevation ridge contour rings */}
        <g stroke="#0EA5E9" strokeOpacity="0.16" strokeWidth="1.2">
          <ellipse cx="1260" cy="490" rx="260" ry="135" transform="rotate(12 1260 490)" />
          <ellipse cx="1260" cy="490" rx="195" ry="98" transform="rotate(12 1260 490)" />
          <ellipse cx="1260" cy="490" rx="132" ry="64" transform="rotate(12 1260 490)" />
          <ellipse cx="1260" cy="490" rx="72" ry="32" transform="rotate(12 1260 490)" />
        </g>

        {/* Delicate civil survey crosshairs */}
        <g stroke="#1D5FD6" strokeOpacity="0.22" strokeWidth="1.2">
          <path d="M92 96h12M98 90v12" />
          <path d="M1340 140h12M1346 134v12" />
          <path d="M118 612h12M124 606v12" />
          <path d="M1318 628h12M1324 622v12" />
        </g>
      </svg>
    </div>
  )
}
