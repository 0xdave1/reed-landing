import Link from 'next/link';

type Tone = 'light' | 'dark';

export function ReedMark({
  className = 'h-8 w-8',
  tone = 'light',
}: {
  className?: string;
  tone?: Tone;
}) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill={tone === 'dark' ? '#04251B' : '#073B2C'} />
      {tone === 'dark' ? (
        <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="none" stroke="#DCE7DC" strokeOpacity="0.28" />
      ) : null}
      <rect x="7" y="9.4" width="11" height="2.3" rx="1.15" fill="#DCE7DC" />
      <rect x="7" y="14.85" width="18" height="2.3" rx="1.15" fill={tone === 'dark' ? '#F7F6F0' : '#FFFFFF'} />
      <rect x="7" y="20.3" width="14" height="2.3" rx="1.15" fill="#C49A45" />
    </svg>
  );
}

export function Logo({
  tone = 'light',
  className = '',
}: {
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="REED — home"
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-lg ${
        tone === 'dark' ? 'focus-visible:outline-mint' : ''
      } ${className}`}
    >
      <ReedMark className="h-8 w-8 shrink-0" tone={tone} />
      <span
        className={`text-[1.3rem] font-extrabold leading-none tracking-[0.01em] ${
          tone === 'dark' ? 'text-paper' : 'text-ink'
        }`}
      >
        REED
      </span>
    </Link>
  );
}
