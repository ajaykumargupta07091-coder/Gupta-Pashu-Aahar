import Link from "next/link";

/** One golden wheat ear. `mirrored` flips it to the right side of the emblem. */
function WheatEar({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <g transform={mirrored ? "translate(64 0) scale(-1 1)" : undefined} fill="#FACC15">
      <path
        d="M19.5 49 C15.5 42.5 13.5 34 15.5 24.5"
        fill="none"
        stroke="#FACC15"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="13.1" cy="27" rx="1.85" ry="3.3" transform="rotate(-28 13.1 27)" />
      <ellipse cx="18" cy="26.2" rx="1.85" ry="3.3" transform="rotate(22 18 26.2)" />
      <ellipse cx="12.4" cy="32.3" rx="1.95" ry="3.5" transform="rotate(-30 12.4 32.3)" />
      <ellipse cx="17.4" cy="31.5" rx="1.95" ry="3.5" transform="rotate(20 17.4 31.5)" />
      <ellipse cx="12.7" cy="37.8" rx="1.95" ry="3.5" transform="rotate(-28 12.7 37.8)" />
      <ellipse cx="17.6" cy="37" rx="1.95" ry="3.5" transform="rotate(22 17.6 37)" />
      <ellipse cx="13.9" cy="43" rx="1.85" ry="3.3" transform="rotate(-26 13.9 43)" />
      <ellipse cx="18.5" cy="42.3" rx="1.85" ry="3.3" transform="rotate(24 18.5 42.3)" />
    </g>
  );
}

/**
 * Original GUPTA PASHU AAHAR emblem:
 * a cow head with golden horns, a green field and two golden wheat ears,
 * inside a dark forest-green ring with a golden border.
 */
export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="GUPTA PASHU AAHAR logo"
    >
      <circle cx="32" cy="32" r="31" fill="#14532D" />
      <circle cx="32" cy="32" r="27.6" fill="none" stroke="#FACC15" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="24" fill="#FFFEF5" />
      {/* green field */}
      <path d="M8.53 37 A24 24 0 0 0 55.47 37 Z" fill="#22C55E" />
      {/* golden wheat */}
      <WheatEar />
      <WheatEar mirrored />
      {/* cow horns */}
      <path d="M25.5 21.5 C21 20.5 17.4 17 17.4 12.4 C20.6 14.8 23.6 16.2 27.6 16.7 Z" fill="#FACC15" />
      <path d="M38.5 21.5 C43 20.5 46.6 17 46.6 12.4 C43.4 14.8 40.4 16.2 36.4 16.7 Z" fill="#FACC15" />
      {/* cow ears */}
      <path d="M24 24.5 C19.4 22.4 15.8 24.4 16.2 28.4 C16.6 31.4 20.6 32 23 29.6 Z" fill="#14532D" />
      <path d="M40 24.5 C44.6 22.4 48.2 24.4 47.8 28.4 C47.4 31.4 43.4 32 41 29.6 Z" fill="#14532D" />
      {/* cow face */}
      <path
        d="M32 17.6 C39.6 17.6 44.6 22.6 44.6 30 C44.6 35 42.6 39 39.6 42.4 C37.6 45 34.9 47 32 47 C29.1 47 26.4 45 24.4 42.4 C21.4 39 19.4 35 19.4 30 C19.4 22.6 24.4 17.6 32 17.6 Z"
        fill="#14532D"
      />
      {/* forehead mark */}
      <path d="M32 21 L34 23.5 L32 26 L30 23.5 Z" fill="#FACC15" />
      {/* eyes */}
      <circle cx="26.4" cy="29" r="1.6" fill="#FACC15" />
      <circle cx="37.6" cy="29" r="1.6" fill="#FACC15" />
      {/* muzzle */}
      <ellipse cx="32" cy="40.6" rx="6.6" ry="4.4" fill="#FFFEF5" />
      <circle cx="29.8" cy="40.8" r="1.05" fill="#14532D" />
      <circle cx="34.2" cy="40.8" r="1.05" fill="#14532D" />
      <path
        d="M29.6 43.3 Q32 44.8 34.4 43.3"
        fill="none"
        stroke="#14532D"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  variant = "dark",
  compact = false,
}: {
  variant?: "dark" | "light";
  compact?: boolean;
}) {
  const isLight = variant === "light";
  return (
    <Link
      href="/"
      aria-label="GUPTA PASHU AAHAR — Home"
      className="group inline-flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-3"
    >
      <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12" />
      {!compact && (
        <span className="hidden flex-col leading-none min-[350px]:flex">
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.3em] sm:text-[10px] ${
              isLight ? "text-gold-300" : "text-gold-600"
            }`}
          >
            Gupta
          </span>
          <span
            className={`mt-1 whitespace-nowrap text-[12px] font-extrabold uppercase leading-none tracking-tight sm:text-[17px] ${
              isLight ? "text-white" : "text-forest-950"
            }`}
          >
            Pashu Aahar
          </span>
          <span
            className={`mt-1 hidden text-[11px] font-semibold leading-none sm:block sm:text-xs ${
              isLight ? "text-forest-200" : "text-forest-700"
            }`}
          >
            गुप्ता पशु आहार
          </span>
        </span>
      )}
    </Link>
  );
}
