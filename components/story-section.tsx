import type {ReactNode} from 'react';
import { Phone } from '@/components/phone';

function StageLabel({children, light = false}: {children: ReactNode; light?: boolean}) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.19em] ${
        light ? 'text-mint' : 'text-ink-muted'
      }`}
    >
      <span className="h-4 w-1 shrink-0 rounded-full bg-amber" aria-hidden="true" />
      {children}
    </p>
  );
}

function Detail({children, light = false}: {children: ReactNode; light?: boolean}) {
  return (
    <li className="flex gap-3 text-[15px] leading-relaxed">
      <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
      <span className={light ? 'text-paper/80' : 'text-ink-soft'}>{children}</span>
    </li>
  );
}

export function StorySection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="moves-title"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <div className="max-w-3xl">
          <p className="section-label">How REED works</p>
          <h2
            id="moves-title"
            className="display mt-5 text-[clamp(2.65rem,8.5vw,4.8rem)] text-ink"
          >
            <span className="block">Three moves.</span>
            <span className="serif-accent mt-1 block text-forest">One confident take.</span>
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
            REED is built around the three verbs on its splash screen. Here is what each one does
            once the camera is on.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-16 sm:mt-20 sm:gap-20 lg:gap-24">
          {/* 01 — Prepare */}
          <article
            aria-labelledby="prepare-title"
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16"
          >
            <div className="min-w-0">
              <StageLabel>Step 01 · Prepare</StageLabel>
              <h3
                id="prepare-title"
                className="mt-4 text-balance text-[1.95rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.4rem]"
              >
                Write it once. Then sound like yourself.
              </h3>
              <p className="mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
                Start with plain text. Paste an old draft or write from scratch, and REED counts the
                words and estimates the read —{' '}
                <strong className="font-bold text-ink">412 words, about two minutes</strong> — before
                you ever open the studio.
              </p>
              <ul role="list" className="mt-6 flex flex-col gap-3.5">
                <Detail>
                  <strong className="font-bold text-ink">Autosave as you type.</strong> Every edit is
                  written as you go; paste new text, clear formatting, or discard in one tap.
                </Detail>
                <Detail>
                  <strong className="font-bold text-ink">A library that stays tidy.</strong> Recent
                  and Saved scripts carry their word count, read time, and date.
                </Detail>
              </ul>
            </div>

            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-[2rem] border border-ink/10 bg-paper-deep px-5 py-10 sm:min-h-[540px]">
              <div
                className="absolute left-1/2 top-1/2 h-[76%] w-[58%] -translate-x-[56%] -translate-y-1/2 -rotate-[5deg] rounded-[2rem] border border-ink/10 bg-paper"
                aria-hidden="true"
              />
              <Phone
                className="relative z-10 w-[200px] rotate-[1.5deg] sm:w-[228px] lg:w-[238px]"
                src="/screens/05-script-editor.png"
                alt="REED script editor for Q4 Product Keynote, showing 412 words · 2m read, autosave status, and the script body."
                width={342}
                height={780}
                sizes="(min-width: 1024px) 238px, (min-width: 640px) 228px, 200px"
              />
            </div>
          </article>

          {/* 02 — Position */}
          <article
            aria-labelledby="position-title"
            className="overflow-hidden rounded-[2rem] bg-forest text-paper"
          >
            <div className="grid items-center gap-6 p-5 sm:p-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14 lg:p-14">
              <div className="order-2 flex justify-center lg:order-1">
                <Phone
                  className="w-[156px] sm:w-[184px] lg:w-[198px]"
                  src="/screens/06-teleprompter-setup.png"
                  alt="REED Teleprompter setup screen with reading speed, font size, alignment, countdown, mirroring, and Start teleprompter controls."
                  width={342}
                  height={1008}
                  sizes="(min-width: 1024px) 198px, (min-width: 640px) 184px, 156px"
                />
              </div>

              <div className="order-1 min-w-0 lg:order-2 lg:py-4">
                <StageLabel light>Step 02 · Position</StageLabel>
                <h3
                  id="position-title"
                  className="mt-4 text-balance text-[1.95rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-paper sm:text-[2.4rem]"
                >
                  Tune the pace to your voice.
                </h3>
                <p className="mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-paper/75 sm:text-base">
                  Choose how the script moves and how it looks. Every setting lives on one screen,
                  so you can dial in the feel of a take in seconds.
                </p>
                <ul role="list" className="mt-6 flex flex-col gap-3.5">
                  <Detail light>
                    <strong className="font-bold text-paper">Pace and typography.</strong> 40–240
                    wpm, font size, weight, alignment, line spacing, reading width, and text colour.
                  </Detail>
                  <Detail light>
                    <strong className="font-bold text-paper">Three ways to roll.</strong> Start in
                    the Reading Studio, float the Android overlay, or record in Camera Studio.
                  </Detail>
                  <Detail light>
                    <strong className="font-bold text-paper">Finishing touches.</strong> Countdown
                    from none to 10 seconds, mirroring for glass rigs, and reading-position memory.
                  </Detail>
                </ul>
              </div>
            </div>
          </article>

          {/* 03 — Perform */}
          <article
            aria-labelledby="perform-title"
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16"
          >
            <div className="min-w-0">
              <StageLabel>Step 03 · Perform</StageLabel>
              <h3
                id="perform-title"
                className="mt-4 text-balance text-[1.95rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.4rem]"
              >
                Eyes on the lens. Words in flow.
              </h3>
              <p className="mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
                The dark Reading Studio keeps the whole script in view while a single amber bar
                follows the paragraph you are on. Or step into Camera Studio: the script sits near
                the lens, the timer rolls, and Review lets you watch the take before it leaves the
                app.
              </p>
              <ul role="list" className="mt-6 flex flex-col gap-3.5">
                <Detail>
                  <strong className="font-bold text-ink">The reading line.</strong> Your active
                  paragraph brightens and picks up an amber bar; the rest stays visible but quiet.
                </Detail>
                <Detail>
                  <strong className="font-bold text-ink">Record, review, keep.</strong> Retake in one
                  tap, or Save to Photos when the take is right.
                </Detail>
              </ul>
            </div>

            <div className="relative mx-auto aspect-[1/1.23] w-full max-w-[32rem] overflow-hidden rounded-[2rem] border border-ink/10 bg-paper-deep">
              <div className="absolute left-[4%] top-[12%] w-[44%] -rotate-[4deg]">
                <Phone
                  src="/screens/07-reading-studio.png"
                  alt="REED Reading Studio in dark mode with the amber reading line on the active paragraph."
                  width={342}
                  height={780}
                  sizes="(min-width: 640px) 225px, 44vw"
                />
              </div>
              <div className="absolute right-[3%] top-[6%] z-10 w-[52%] rotate-[2.5deg]">
                <Phone
                  src="/screens/09-camera-studio.png"
                  alt="REED Camera Studio recording view with the script pinned near the camera lens."
                  width={342}
                  height={756}
                  sizes="(min-width: 640px) 266px, 52vw"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
