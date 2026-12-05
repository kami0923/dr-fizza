import { useId } from "react";

// Monogram badge used across the site: a deep teal tile, a fine gold hairline
// ring, the "DF" initials (Dr. Fizza) and a gold pulse/heartbeat line.
const BADGE_SIZES = { sm: 38, md: 46, lg: 58 };

export default function Logo({
  variant = "full", // "full" | "mark"
  tone = "dark", // "dark" = for light backgrounds, "light" = for dark backgrounds
  size = "md",
  className = "",
}) {
  const uid = useId().replace(/:/g, "");
  const badgeId = `df-badge-${uid}`;
  const goldId = `df-gold-${uid}`;
  const px = BADGE_SIZES[size] ?? BADGE_SIZES.md;
  const isLight = tone === "light";

  const Mark = (
    <svg
      width={px}
      height={px}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      role="img"
      aria-label="DF — Dr. Fizza Physiotherapy Clinic monogram"
    >
      <defs>
        <linearGradient id={badgeId} x1="4" y1="2" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isLight ? "#2f816d" : "#26705f"} />
          <stop offset="52%" stopColor="#12463f" />
          <stop offset="100%" stopColor="#08211d" />
        </linearGradient>
        <linearGradient id={goldId} x1="8" y1="6" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f4e3bd" />
          <stop offset="60%" stopColor="#c89b4a" />
          <stop offset="100%" stopColor="#a67e37" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" width="54" height="54" rx="17" fill={`url(#${badgeId})`} />
      <rect
        x="4.25"
        y="4.25"
        width="47.5"
        height="47.5"
        rx="14"
        stroke={`url(#${goldId})`}
        strokeOpacity={isLight ? "0.85" : "0.55"}
        strokeWidth="1"
      />

      <text
        x="28"
        y="25.5"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Fraunces, Georgia, 'Times New Roman', serif"
        fontSize="21"
        fontWeight="600"
        letterSpacing="-0.6"
        fill="#fbf7ef"
      >
        DF
      </text>

      <path
        d="M15 41h4.6l2.4-5 2.6 8.6 2.4-5.8 1.6 2.2H41"
        stroke={`url(#${goldId})`}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (variant === "mark") return <span className={className}>{Mark}</span>;

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {Mark}
      <span className="leading-tight">
        <span
          className={`block font-display text-[1.05rem] font-semibold tracking-tight sm:text-xl ${
            isLight ? "text-sand-50" : "text-teal-900"
          }`}
        >
          Dr. Fizza, DPT, M.OMPT
        </span>
        <span
          className={`mt-0.5 block text-[9.5px] font-bold uppercase tracking-[0.12em] sm:text-[10.5px] sm:tracking-[0.19em] ${
            isLight ? "text-gold-400" : "text-gold-600"
          }`}
        >
          Dr. Fizza Physiotherapy Clinic
        </span>
      </span>
    </span>
  );
}
