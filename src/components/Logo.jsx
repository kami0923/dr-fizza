export default function Logo({ variant = "full", className = "" }) {
  const Mark = (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <circle cx="22" cy="22" r="21" stroke="#C89B4A" strokeWidth="1.2" />
      <path
        d="M22 8c-6.5 1-11 6.6-11 13.4C11 28.6 16.8 34 22 36c5.2-2 11-7.4 11-14.6C33 14.6 28.5 9 22 8Z"
        fill="#12463F"
      />
      <path
        d="M13 22c2.5-4.5 5-4.5 6.5-1.5 1.2-3.5 3.3-3.5 4.5-1 1.4-4 4-4 7 0"
        stroke="#F6F5F0"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );

  if (variant === "mark") return <div className={className}>{Mark}</div>;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {Mark}
      <div className="leading-none">
        <div className="font-display font-semibold text-lg sm:text-xl tracking-tight text-teal-800">
          Afshan Kamran
        </div>
        <div className="font-display italic text-[11px] sm:text-xs text-gold-600 -mt-0.5">
          Aashii Physiotherapy &amp; Rehab
        </div>
      </div>
    </div>
  );
}
