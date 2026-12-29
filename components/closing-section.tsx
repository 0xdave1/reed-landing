import { ArrowUp } from 'lucide-react';
import { AppleIcon, GooglePlayIcon } from '@/components/store-icons';

export function ClosingSection() {
  return (
    <section aria-labelledby="closing-title" className="bg-forest text-paper">
      <div className="shell py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-16">
          <div>
            <p className="section-label section-label--light">Ready when you are</p>
            <h2
              id="closing-title"
              className="display mt-5 text-[clamp(3.1rem,12.5vw,5.6rem)] text-paper"
            >
              <span className="block">Ready when</span>
              <span className="serif-accent mt-1 block text-mint">you are.</span>
            </h2>
            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-paper/75 sm:text-[1.05rem]">
              REED launches first on Android through Google Play. The install button goes live soon.
              The App Store version is not out yet — we would rather ship it right than ship it
              early.
            </p>
            <a
              href="#studio"
              className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold text-mint focus-visible:outline-mint"
            >
              <span className="border-b border-mint/30 pb-0.5 transition-colors group-hover:border-mint">
                Try the reading line while you wait
              </span>
              <ArrowUp
                size={15}
                className="transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <ul role="list" className="flex flex-col gap-3.5">
            <li className="rounded-2xl bg-paper p-4 text-ink sm:p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-mint">
                  <GooglePlayIcon className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-ink-muted">
                    Android
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-xl">
                    Google Play
                  </p>
                  <p className="mt-0.5 text-sm font-semibold leading-tight text-forest">
                    Install coming soon
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-amber/60 bg-amber/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink sm:inline-block">
                  Soon
                </span>
              </div>
            </li>

            <li className="rounded-2xl border border-paper/18 bg-paper/[0.04] p-4 sm:p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-paper/10 text-paper">
                  <AppleIcon className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-paper/60">
                    iOS
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold leading-tight tracking-[-0.025em] text-paper sm:text-xl">
                    App Store
                  </p>
                  <p className="mt-0.5 text-sm font-semibold leading-tight text-paper/70">
                    Not yet released
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
