import {SUPPORT_EMAIL} from '@/lib/site';

export function SupportEmail({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  if (SUPPORT_EMAIL) {
    return (
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className={`font-bold underline decoration-amber decoration-2 underline-offset-4 hover:text-forest ${
          tone === 'dark' ? 'text-mint hover:text-paper' : 'text-forest'
        } ${className}`}
      >
        {SUPPORT_EMAIL}
      </a>
    );
  }

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 ${className}`}>
      <span
        className={`inline-block rounded-md px-2 py-0.5 text-[0.92em] font-bold ${
          tone === 'dark' ? 'bg-paper/10 text-paper' : 'bg-amber/20 text-ink'
        }`}
      >
        [Support email placeholder]
      </span>
      <span
        className={`text-[0.8em] font-semibold ${
          tone === 'dark' ? 'text-paper/65' : 'text-ink-muted'
        }`}
      >
        to be configured before release
      </span>
    </span>
  );
}
