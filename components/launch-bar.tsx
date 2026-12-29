import { AppleIcon, GooglePlayIcon } from '@/components/store-icons';

export function LaunchBar() {
  return (
    <section id="get-reed" aria-labelledby="launch-title" className="bg-amber text-forest-deep">
      <div className="shell grid gap-6 py-7 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:items-center md:gap-10 lg:py-8">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-forest-deep/80">
            Launch status
          </p>
          <h2
            id="launch-title"
            className="mt-2 text-balance text-[1.65rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-3xl"
          >
            Coming first to Android.
          </h2>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="flex items-center gap-3 rounded-2xl bg-forest-deep px-3.5 py-3.5 text-paper shadow-[0_16px_28px_-20px_rgba(2,36,22,0.8)]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-forest-deep">
              <GooglePlayIcon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-extrabold leading-tight">Google Play</span>
              <span className="mt-0.5 block text-xs font-semibold leading-tight text-mint">
                Install coming soon
              </span>
            </span>
          </li>

          <li className="flex items-center gap-3 rounded-2xl border border-forest-deep/25 px-3.5 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-deep/10 text-forest-deep">
              <AppleIcon className="h-[22px] w-[22px]" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-extrabold leading-tight">App Store</span>
              <span className="mt-0.5 block text-xs font-semibold leading-tight text-forest-deep/85">
                Not yet released
              </span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
