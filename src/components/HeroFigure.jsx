// Abstract, tasteful flat-illustration of a hijab-wearing physiotherapist in a
// stretching/assessment pose, built from soft geometric silhouettes — not a photo,
// not a depiction of any real person.
export default function HeroFigure({ className = "" }) {
  return (
    <svg
      viewBox="0 0 420 520"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a physiotherapist in hijab guiding a patient stretch"
    >
      <defs>
        <linearGradient id="robeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#194b42" />
          <stop offset="100%" stopColor="#0b2b26" />
        </linearGradient>
        <linearGradient id="scarfGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c7a6b" />
          <stop offset="100%" stopColor="#12463f" />
        </linearGradient>
      </defs>

      {/* backdrop disc */}
      <circle cx="230" cy="230" r="200" fill="#EADFD0" opacity="0.55" />
      <circle cx="230" cy="230" r="200" fill="none" stroke="#C89B4A" strokeWidth="1" opacity="0.4" />

      {/* floating care icons */}
      <g opacity="0.9">
        <circle cx="70" cy="120" r="26" fill="#C89B4A" opacity="0.16" />
        <path d="M58 120h24M70 108v24" stroke="#a67e37" strokeWidth="3" strokeLinecap="round" />
        <circle cx="365" cy="400" r="30" fill="#2c7a6b" opacity="0.14" />
        <path d="M350 400c4-10 12-16 15-16s11 6 15 16c-4 8-11 13-15 13s-11-5-15-13Z" fill="#194b42" opacity="0.5" />
      </g>

      {/* seated patient (simplified, being assisted) */}
      <g transform="translate(255,300)">
        <ellipse cx="45" cy="185" rx="70" ry="12" fill="#12463f" opacity="0.08" />
        <path d="M0 40c0-18 14-30 30-30s30 12 30 30v70c0 10-8 18-18 18H18c-10 0-18-8-18-18V40Z" fill="#ddc9a8" />
        <circle cx="30" cy="8" r="18" fill="#ddc9a8" />
        <path d="M32 120c8 20 20 35 40 42" stroke="#a67e37" strokeWidth="8" strokeLinecap="round" fill="none" />
      </g>

      {/* therapist figure */}
      <g transform="translate(70,60)">
        {/* scarf drape behind */}
        <path
          d="M95 10c-46 6-78 44-78 96 0 46 22 78 22 130 0 30 20 46 56 46h6c-18-58-18-118 6-158 18-30 12-84-12-114Z"
          fill="url(#scarfGrad)"
        />
        {/* robe body */}
        <path
          d="M80 96c-6 26-14 40-14 78 0 54 8 96 8 128 0 20 16 34 40 34h34c22 0 36-16 36-36 0-40 10-88 4-132-6-46-22-70-44-84-16 20-42 20-64 12Z"
          fill="url(#robeGrad)"
        />
        {/* fold highlight */}
        <path d="M108 120c-4 40-2 96 10 176" stroke="#2c7a6b" strokeWidth="3" opacity="0.5" fill="none" strokeLinecap="round" />
        {/* face */}
        <circle cx="98" cy="48" r="34" fill="#e9c9a0" />
        {/* hijab wrap over head */}
        <path
          d="M60 44c0-30 22-52 50-52 26 0 48 20 50 48 2 20-6 30-10 34-4-16-14-26-26-30 4 10 2 20-4 26-8-14-22-20-36-18-8 2-14 8-16 16-6-6-8-14-8-24Z"
          fill="url(#scarfGrad)"
        />
        <path d="M64 60c-6 10-8 22-4 34" stroke="#12463f" strokeWidth="10" strokeLinecap="round" fill="none" />

        {/* extended arm guiding stretch */}
        <path
          d="M158 150c34 4 62 22 78 46"
          stroke="url(#robeGrad)"
          strokeWidth="22"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="238" cy="198" r="13" fill="#e9c9a0" />
      </g>

      {/* gold pulse line motif along the base */}
      <path
        d="M20 470h60l14-30 16 46 14-30 12 14h80l14-24 16 40 14-26h140"
        stroke="#C89B4A"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
    </svg>
  );
}
