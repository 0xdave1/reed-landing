import { ArrowDown, ArrowRight } from 'lucide-react';
import { Phone } from '@/components/phone';
import { GOOGLE_PLAY_URL } from '@/lib/site';

export function Hero() {
  const badgeClass =
    'hero-enter hero-enter-1 inline-flex max-w-full items-center gap-2 rounded-full border border-ink/12 bg-paper-bright/70 px-3 py-2 text-[11px] font-extrabold leading-none text-forest sm:text-xs';

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-12 pt-9 sm:pb-16 sm:pt-14 lg:pb-24 lg:pt-20"
    >
      <div className="shell grid items-center gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-8">
        <div className="min-w-0">
          {GOOGLE_PLAY_URL ? (
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={badgeClass}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
              <span>Get it on Google Play</span>
            </a>
          ) : (
            <p className={badgeClass}>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
              <span>Coming soon to Google Play</span>
            </p>
          )}

          <h1
            id="hero-title"
            className="display hero-enter hero-enter-2 mt-5 text-[clamp(2.85rem,13.5vw,4rem)] sm:mt-6 sm:text-[clamp(3.9rem,8.2vw,4.8rem)] lg:text-[4.85rem]"
          >
            <span className="block">Your words.</span>
            <span className="block">Your camera.</span>
            <span className="serif-accent mt-[-0.03em] block pr-2 text-forest">Your flow.</span>
          </h1>

          <p className="hero-enter hero-enter-3 mt-5 max-w-[33rem] text-pretty text-[0.98rem] leading-relaxed text-ink-soft sm:mt-6 sm:text-lg">
            REED is the Android teleprompter that keeps your script beside the camera lens. Prepare
            your script, follow your words and record with confidence.
          </p>

          <div className="hero-enter hero-enter-4 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-8">
            <a href="#how-it-works" className="btn btn--primary w-full sm:w-auto">
              See how REED works
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a
              href="#studio"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-ink"
            >
              <span className="border-b border-ink/25 pb-0.5 transition-colors group-hover:border-amber">
                Try the reading line
              </span>
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <p className="hero-enter hero-enter-5 mt-7 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.17em] text-ink-muted sm:mt-9">
            <span className="h-4 w-1 rounded-full bg-amber" aria-hidden="true" />
            Prepare. Position. Perform.
          </p>
        </div>

        <div className="hero-art hero-enter-art">
          <div className="hero-art__stage" aria-hidden="true" />

          <div className="hero-art__reading">
            <Phone
              src="/screens/07-reading-studio.png"
              alt="REED Reading Studio in dark mode: script text with an amber bar on the active paragraph, a pace panel, and a Play button."
              width={342}
              height={780}
              sizes="(min-width: 1024px) 230px, 220px"
            />
          </div>

          <div className="hero-art__camera">
            <Phone
              src="/screens/09-camera-studio.png"
              alt="REED Camera Studio: a presenter on camera with the teleprompter script pinned above the lens and a recording timer."
              width={342}
              height={756}
              sizes="(min-width: 1024px) 260px, (min-width: 640px) 270px, 222px"
              preload
            />
          </div>

          <div className="hero-art__chip" aria-hidden="true">
            <span className="h-7 w-1 shrink-0 rounded-full bg-amber" />
            <span>
              <span className="block text-sm font-extrabold leading-none tracking-[-0.02em] text-ink">
                145 wpm
              </span>
              <span className="mt-1.5 block text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-ink-muted">
                Steady pace
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
