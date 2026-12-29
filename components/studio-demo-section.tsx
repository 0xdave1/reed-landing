import { TeleprompterDemo } from '@/components/teleprompter-demo';

export function StudioDemoSection() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className="relative overflow-hidden bg-forest-deep py-20 text-paper sm:py-24 lg:py-28"
    >
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-16">
          <div>
            <p className="section-label section-label--light">Try it live</p>
            <h2
              id="studio-title"
              className="display mt-5 text-[clamp(2.7rem,10.5vw,4.9rem)] text-paper"
            >
              <span className="block">Meet the</span>
              <span className="serif-accent mt-1 block text-mint">reading line.</span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-pretty text-[15px] leading-relaxed text-paper/75 sm:text-base">
              This is not a video. It is a working reading surface: press play and the script moves
              at your pace. Drag the pace control, pause, restart — the amber bar follows wherever
              you are reading.
            </p>
            <p className="mt-3 text-xs font-semibold text-paper/65">
              Starts at REED&apos;s 145 wpm default.
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 lg:mt-14">
          <TeleprompterDemo />
        </div>
      </div>
    </section>
  );
}
