import Link from "next/link";

export default function LabLogo({
  compact = false,
  ariaLabel = "Lab Station home",
}: {
  compact?: boolean;
  ariaLabel?: string;
}) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label={ariaLabel}>
      <span className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-lab-yellow bg-lab-ink text-lab-yellow group-hover:rotate-6">
        <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
          <path fill="currentColor" d="M20 11h24l5 14-6 5v15H21V30l-6-5 5-14Zm4 6-3 8 6 5h10l6-5-3-8H24Z" />
          <circle cx="25" cy="24" r="3.5" fill="#0A0A08" />
          <circle cx="39" cy="24" r="3.5" fill="#0A0A08" />
          <path fill="currentColor" d="M18 33h9v18H18zM37 33h9v18h-9zM28 35h8v13h-8z" />
          <path fill="#0A0A08" d="M21 37h3v10h-3zM40 37h3v10h-3zM31 38h2v7h-2z" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="display-font block text-2xl tracking-wide text-white">LAB</span>
          <span className="condensed-font block text-[11px] tracking-[0.34em] text-lab-yellow">STATION</span>
        </span>
      )}
    </Link>
  );
}
