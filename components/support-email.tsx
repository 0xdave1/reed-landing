import { SUPPORT_EMAIL } from '@/lib/site';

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
    <a
      href="/support#contact"
      className={`font-bold underline decoration-amber decoration-2 underline-offset-4 ${
        tone === 'dark' ? 'text-mint hover:text-paper' : 'text-forest hover:decoration-forest'
      } ${className}`}
    >
      Contact support
    </a>
  );
}
