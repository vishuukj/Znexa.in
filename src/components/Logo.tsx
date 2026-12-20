export function Logo({ size = 32, showDomain = false }: { size?: number; showDomain?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="19" fill="#0A0A0C" />
        <circle cx="20" cy="20" r="18" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <path
          d="M11 14H22.2L13.6 26H22.4"
          stroke="#FFFFFF"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.2 26V14L31.4 26V14"
          stroke="#EF4444"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-bold tracking-tight text-[17px] leading-none text-[var(--text)]">
        Znexa
        {showDomain && <span className="text-[var(--text-muted)] font-medium">.in</span>}
      </span>
    </span>
  );
}
