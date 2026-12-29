import { Phone } from '@/components/phone';

const OVERLAY_POINTS = [
  'Drag the floating window anywhere over the viewfinder',
  'Pause the scroll or adjust Opacity mid-take',
  'Expanded, minimized, or waiting on overlay permission',
];

const DETAILS = [
  {
    value: '40–240 wpm',
    copy: 'Fine-tune your pace before or during a take.',
  },
  {
    value: 'Autosave',
    copy: 'Every edit is written as you type.',
  },
  {
    value: 'Countdown',
    copy: 'None, 3, 5, or 10 seconds before the scroll starts.',
  },
  {
    value: 'Mirroring',
    copy: 'Flip the script horizontally for glass rigs.',
  },
  {
    value: 'Reading memory',
    copy: 'Pick up on the paragraph where you stopped.',
  },
  {
    value: 'Three text colours',
    copy: 'Pure white, soft mint, or reading amber.',
  },
];

export function OverlaySection() {
  return (
    <section id="overlay" aria-labelledby="overlay-title" className="py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="max-w-3xl">
          <p className="section-label">Beyond the reading studio</p>
          <h2
            id="overlay-title"
            className="display mt-5 text-[clamp(2.65rem,8.5vw,4.6rem)] text-ink"
          >
            <span className="block">Your camera app.</span>
            <span className="serif-accent mt-1 block text-forest">Our script.</span>
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
            Stay inside the camera app you already know. REED floats above it, keeps your script in
            view, and leaves the record button in your hands.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-12 lg:gap-6">
          <article
            aria-labelledby="overlay-card-title"
            className="overflow-hidden rounded-[2rem] bg-forest text-paper lg:col-span-7"
          >
            <div className="grid gap-7 px-6 pt-7 sm:px-10 sm:pt-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-2 lg:pt-12">
              <div className="min-w-0 lg:pb-12">
                <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.19em] text-mint">
                  <span className="h-4 w-1 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                  Android overlay
                </p>
                <h3
                  id="overlay-card-title"
                  className="mt-4 text-[1.8rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-paper sm:text-[2.3rem]"
                >
                  <span className="block">Borrow your camera app.</span>{' '}
                  <span className="block">Bring your script.</span>
                </h3>
                <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-paper/75">
                  Open REED&apos;s floating window over the camera app you already use. Drag it out
                  of the way, drop the opacity, and pause whenever you need a breath.
                </p>
                <ul role="list" className="mt-5 flex flex-col gap-2.5">
                  {OVERLAY_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm font-semibold leading-relaxed text-paper/80"
                    >
                      <span
                        className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center lg:self-end">
                <Phone
                  className="-mb-9 w-[188px] rotate-[2deg] sm:w-[220px] lg:-mb-14 lg:w-[238px]"
                  src="/screens/08-android-overlay.png"
                  alt="REED floating over an Android camera app: script text with Pause and Opacity controls above the camera's record button."
                  width={342}
                  height={780}
                  sizes="(min-width: 1024px) 238px, (min-width: 640px) 220px, 188px"
                />
              </div>
            </div>
          </article>

          <article
            aria-labelledby="review-card-title"
            className="flex flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-paper-deep lg:col-span-5"
          >
            <div className="px-6 pt-7 sm:px-9 sm:pt-9">
              <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.19em] text-ink-muted">
                <span className="h-4 w-1 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                Camera Studio · Review
              </p>
              <h3
                id="review-card-title"
                className="mt-4 text-balance text-[1.9rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.1rem]"
              >
                Roll. Review. Keep the take.
              </h3>
              <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-ink-soft">
                Record inside REED with the script pinned near the lens, then watch the take before
                it leaves the app. Retake in one tap, or Save to Photos when it is right.
              </p>
            </div>

            <div className="mt-auto flex justify-center px-5 pt-8">
              <Phone
                className="-mb-11 w-[186px] -rotate-[1.5deg] sm:w-[208px]"
                src="/screens/10-recording-review.png"
                alt="REED Review take screen: the recorded video above Retake and Save to Photos buttons."
                width={342}
                height={780}
                sizes="(min-width: 1024px) 208px, 186px"
              />
            </div>
          </article>
        </div>

        <div className="mt-14 sm:mt-20">
          <div className="flex flex-col gap-3 border-b border-ink/15 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <h3 className="max-w-lg text-balance text-2xl font-extrabold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[1.9rem]">
              Small details that keep you in flow.
            </h3>
            <p className="shrink-0 text-sm font-medium text-ink-muted">
              Straight from REED&apos;s Teleprompter setup.
            </p>
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-3">
            {DETAILS.map((detail) => (
              <div key={detail.value} className="border-b border-ink/10 py-5 pr-4 md:pr-8">
                <dt className="text-[15px] font-extrabold tracking-[-0.02em] text-ink sm:text-base">
                  {detail.value}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{detail.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
