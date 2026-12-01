// Editorial-style vector portrait of Dr. Fizza (DPT, M.OMPT): a hijab-wearing
// physiotherapist in a lab coat, framed inside a gold-lined arch. Built entirely
// from gradients and layered shapes — no photo, no AI-generated imagery, and not
// a depiction of any specific real person.
//
// To use a real photograph instead, drop the file in `public/` (for example
// `public/dr-fizza.jpg`) and render it as:
//   <img src="/dr-fizza.jpg" alt="Dr. Fizza, DPT, M.OMPT"
//        className="h-auto w-full object-cover" />
export default function HeroFigure({ className = "" }) {
  return (
    <svg
      viewBox="0 0 440 560"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Portrait illustration of Dr. Fizza, a physiotherapist in a lab coat"
    >
      <defs>
        {/* arch-shaped clip keeps every layer inside the frame */}
        <clipPath id="akArchClip">
          <path d="M30 560V190A190 190 0 0 1 410 190V560Z" />
        </clipPath>

        <linearGradient id="akSky" x1="220" y1="0" x2="220" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eef4f2" />
          <stop offset="55%" stopColor="#f2f6f4" />
          <stop offset="100%" stopColor="#faf8f4" />
        </linearGradient>

        <linearGradient id="akScarf" x1="120" y1="120" x2="330" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3a8b77" />
          <stop offset="45%" stopColor="#1f5f53" />
          <stop offset="100%" stopColor="#0f3d37" />
        </linearGradient>

        <linearGradient id="akScarfInner" x1="170" y1="330" x2="280" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2c7a6b" />
          <stop offset="100%" stopColor="#12463f" />
        </linearGradient>

        <linearGradient id="akSkin" x1="170" y1="200" x2="275" y2="350" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f6d8b4" />
          <stop offset="55%" stopColor="#eec49a" />
          <stop offset="100%" stopColor="#dfae7f" />
        </linearGradient>

        <linearGradient id="akCoat" x1="110" y1="380" x2="340" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f7faf8" />
          <stop offset="100%" stopColor="#e9efec" />
        </linearGradient>

        <linearGradient id="akScrubs" x1="200" y1="370" x2="250" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2c7a6b" />
          <stop offset="100%" stopColor="#123f39" />
        </linearGradient>

        <linearGradient id="akGoldLine" x1="40" y1="0" x2="400" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f4e3bd" />
          <stop offset="55%" stopColor="#c89b4a" />
          <stop offset="100%" stopColor="#a67e37" />
        </linearGradient>

        <radialGradient id="akGlow" cx="50%" cy="42%" r="52%">
          <stop offset="0%" stopColor="#e8cf9c" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#e8cf9c" stopOpacity="0" />
        </radialGradient>

        <pattern id="akDots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="#c89b4a" fillOpacity="0.4" />
        </pattern>

        <filter id="akSoft" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0b2b26" floodOpacity="0.16" />
        </filter>
      </defs>

      <g clipPath="url(#akArchClip)">
        <rect x="0" y="0" width="440" height="560" fill="url(#akSky)" />
        <circle cx="220" cy="230" r="215" fill="url(#akGlow)" />
        <circle cx="220" cy="236" r="188" fill="none" stroke="#c89b4a" strokeWidth="1" strokeOpacity="0.35" />

        {/* organic background shapes */}
        <path
          d="M-10 470c70-40 120-24 176-58s120-30 166 12c34 30 40 76 26 136H-10Z"
          fill="#cfdcd7"
          fillOpacity="0.5"
        />
        <path
          d="M338 168c46 6 82 44 82 92 0 40-24 70-58 84-26-46-42-104-24-176Z"
          fill="#a7cbc1"
          fillOpacity="0.4"
        />
        <rect x="300" y="64" width="120" height="120" fill="url(#akDots)" opacity="0.75" />

        {/* subtle kinesiology-tape ribbons */}
        <g opacity="0.45">
          <rect x="26" y="150" width="118" height="15" rx="7.5" fill="#d7b06b" transform="rotate(-24 26 150)" />
          <rect x="38" y="196" width="90" height="13" rx="6.5" fill="#79b0a1" transform="rotate(-24 38 196)" />
          <rect x="344" y="352" width="104" height="14" rx="7" fill="#2c7a6b" transform="rotate(28 344 352)" />
        </g>

        {/* spine / mobility motif */}
        <g stroke="#c89b4a" strokeOpacity="0.5" fill="none">
          <path d="M372 210c-16 12-16 30 0 42s16 30 0 42 16 30 0 42" strokeWidth="1.6" />
        </g>
        <circle cx="372" cy="210" r="3" fill="#c89b4a" fillOpacity="0.6" />
        <circle cx="372" cy="252" r="3" fill="#c89b4a" fillOpacity="0.6" />
        <circle cx="372" cy="294" r="3" fill="#c89b4a" fillOpacity="0.6" />

        {/* gold pulse-line motif behind the figure */}
        <path
          d="M40 470h56l14-30 16 48 14-30 12 16h62l14-26 16 42 14-28h58l14-22 16 36 14-24h62"
          fill="none"
          stroke="url(#akGoldLine)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          className="animate-draw-line"
          opacity="0.55"
        />

        {/* ---------- figure ---------- */}
        <g filter="url(#akSoft)">
          {/* lab coat */}
          <path d="M64 560c-2-102 34-158 108-172h96c74 14 110 70 108 172Z" fill="url(#akCoat)" />
          {/* coat shading for depth */}
          <path d="M268 560c6-116 32-160 104-172 0 0 4 40 4 172Z" fill="#e4ebe8" fillOpacity="0.85" />
          <path d="M150 560c-4-70 6-122 26-152-34 26-52 82-48 152Z" fill="#eff3f1" />

          {/* teal scrub top in the neckline */}
          <path d="M172 388c14 34 28 58 34 76l14 96 14-96c6-18 20-42 34-76l-48-18Z" fill="url(#akScrubs)" />

          {/* coat lapels */}
          <path
            d="M172 386c16 36 30 62 36 82L156 560H88l42-158c14-8 28-13 42-16Z"
            fill="#ffffff"
            stroke="#dfe8e5"
            strokeWidth="1.2"
          />
          <path
            d="M268 386c-16 36-30 62-36 82L284 560h68l-42-158c-14-8-28-13-42-16Z"
            fill="#ffffff"
            stroke="#dfe8e5"
            strokeWidth="1.2"
          />
          <path d="M126 470c14 32 24 60 28 90" stroke="#dbe5e2" strokeWidth="1.4" fill="none" />
          <path d="M314 470c-14 32-24 60-28 90" stroke="#dbe5e2" strokeWidth="1.4" fill="none" />

          {/* neck */}
          <path d="M196 322h48v56c0 16-11 26-24 26s-24-10-24-26Z" fill="#dda87a" />
          <path d="M196 322h48v22c-14 10-34 10-48 0Z" fill="#c9925f" fillOpacity="0.55" />

          {/* scarf wrapped under the chin */}
          <path
            d="M178 344c8 26 24 44 42 44s34-18 42-44c16 12 26 34 30 58l-144 0c4-24 14-46 30-58Z"
            fill="url(#akScarfInner)"
          />
          <path d="M196 402c14 10 34 10 48 0" stroke="#0f3d37" strokeWidth="1.6" fill="none" strokeOpacity="0.6" />

          {/* hijab: hood with an even-odd "face window" cut-out */}
          <path
            d="M220 126c78 0 124 52 124 126 0 46-12 88-26 118-10 22-26 34-48 36H170c-22-2-38-14-48-36-14-30-26-72-26-118 0-74 46-126 124-126Zm0 68a60 74 0 0 0-60 74 60 74 0 0 0 60 74 60 74 0 0 0 60-74 60 74 0 0 0-60-74Z"
            fill="url(#akScarf)"
            fillRule="evenodd"
          />

          {/* face */}
          <path
            d="M220 194a60 74 0 0 1 60 74 60 74 0 0 1-60 74 60 74 0 0 1-60-74 60 74 0 0 1 60-74Z"
            fill="url(#akSkin)"
          />
          <path d="M262 236c6 30 0 62-16 82 22-4 36-30 36-58 0-14-8-22-20-24Z" fill="#d8a172" fillOpacity="0.3" />
          <ellipse cx="192" cy="292" rx="13" ry="8" fill="#e79a86" fillOpacity="0.22" />
          <ellipse cx="248" cy="292" rx="13" ry="8" fill="#e79a86" fillOpacity="0.22" />
          {/* crisp fabric edge around the face */}
          <path
            d="M220 194a60 74 0 0 1 60 74 60 74 0 0 1-60 74 60 74 0 0 1-60-74 60 74 0 0 1 60-74Z"
            fill="none"
            stroke="#e9f1ee"
            strokeWidth="2.4"
            strokeOpacity="0.9"
          />

          {/* features */}
          <path d="M188 252c7-6 17-7 25-3" stroke="#7d5133" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d="M227 249c8-4 18-3 25 3" stroke="#7d5133" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d="M183 268c7-9 20-9 27 0-7 8-20 8-27 0Z" fill="#3b2a20" />
          <path d="M230 268c7-9 20-9 27 0-7 8-20 8-27 0Z" fill="#3b2a20" />
          <circle cx="190" cy="266" r="1.7" fill="#ffffff" fillOpacity="0.85" />
          <circle cx="237" cy="266" r="1.7" fill="#ffffff" fillOpacity="0.85" />
          <path d="M220 274v16c0 5-4 9-9 10" stroke="#cd8f5e" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M204 316c6 7 26 7 32 0" stroke="#b3695f" strokeWidth="3.2" strokeLinecap="round" fill="none" />

          {/* hijab folds */}
          <path d="M138 208c-16 60-12 124 6 172" stroke="#79b0a1" strokeWidth="2" fill="none" strokeOpacity="0.45" />
          <path d="M302 208c16 60 12 124-6 172" stroke="#79b0a1" strokeWidth="2" fill="none" strokeOpacity="0.35" />
          <path d="M170 150c34-16 74-16 108 2" stroke="#79b0a1" strokeWidth="2" fill="none" strokeOpacity="0.35" />

          {/* gold brooch detail */}
          <circle cx="300" cy="300" r="9" fill="url(#akGoldLine)" />
          <circle cx="300" cy="300" r="4.5" fill="#0b2b26" fillOpacity="0.35" />

        </g>

        {/* ---------- foreground accents ---------- */}
        <g stroke="#c89b4a" strokeWidth="2.4" strokeLinecap="round" opacity="0.7">
          <path d="M74 296v22M63 307h22" />
          <path d="M352 146v18M343 155h18" />
        </g>
      </g>

      <path
        d="M30 560V190A190 190 0 0 1 410 190V560"
        fill="none"
        stroke="url(#akGoldLine)"
        strokeWidth="1.6"
        strokeOpacity="0.75"
      />
      <path
        d="M46 560V192A174 174 0 0 1 394 192V560"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
    </svg>
  );
}
