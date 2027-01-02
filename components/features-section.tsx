import {
  ArrowDownRight,
  ArrowUpDown,
  FileText,
  Gauge,
  PauseCircle,
  PictureInPicture2,
  Timer,
  Video,
} from 'lucide-react';

const FEATURES = [
  {
    id: 'scripts',
    icon: FileText,
    title: 'Script management',
    copy: 'Write from scratch, paste from your clipboard or import a plain-text file up to 2 MB. Every edit autosaves, your library stays tidy, and any script can be exported as a .txt file.',
  },
  {
    id: 'scroll',
    icon: ArrowUpDown,
    title: 'Automatic and manual scrolling',
    copy: 'Let REED move the script at your pace, or pause and drag it by hand in Reading Studio and Camera Studio when you want to hold a line.',
  },
  {
    id: 'speed',
    icon: Gauge,
    title: 'Adjustable scrolling speed',
    copy: 'Set the pace anywhere from 40 to 240 words per minute. Dial it in before you roll, then change it whenever your delivery changes.',
  },
  {
    id: 'pause',
    icon: PauseCircle,
    title: 'Pause and resume',
    copy: 'Stop for a breath, a question or a sip of water, then carry on from where you stopped. REED remembers your reading position.',
  },
  {
    id: 'countdown',
    icon: Timer,
    title: 'Countdown',
    copy: 'Choose no countdown, or give yourself 3, 5 or 10 seconds to settle your hands and find the lens before the script starts moving.',
  },
  {
    id: 'floating',
    icon: PictureInPicture2,
    title: 'Floating teleprompter',
    copy: 'Float the script above the camera app you already use. Drag it beside the lens, adjust opacity and pause mid-take — without changing how you record.',
    featured: true,
  },
  {
    id: 'camera',
    icon: Video,
    title: 'In-app Camera Studio',
    copy: 'Record inside REED with the script pinned near the lens, review the take, then retake in one tap or save it to your gallery when it feels right.',
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.72fr)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <p className="section-label">Feature overview</p>
            <h2
              id="features-title"
              className="display mt-5 text-[clamp(2.65rem,8.6vw,4.6rem)] text-ink"
            >
              <span className="block">Seven pieces.</span>
              <span className="serif-accent mt-1 block text-forest">One smooth take.</span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-1">
            <p className="text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
              From the first draft to the final take, REED handles the mechanics so you can stay
              with your words. Here is what each part does — and the three ways to roll.
            </p>
            <p className="mt-4 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-ink-muted">
              <span className="h-3.5 w-1 rounded-full bg-amber" aria-hidden="true" />
              Reading Studio · Floating overlay · Camera Studio
            </p>
          </div>
        </div>

        <ul
          role="list"
          className="mt-11 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-3"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            const isDark = Boolean(feature.featured);

            return (
              <li
                key={feature.id}
                className={`p-6 sm:p-7 ${isDark ? 'bg-forest text-paper' : 'bg-paper-bright text-ink'}`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    isDark ? 'bg-paper/10 text-mint' : 'bg-forest/[0.06] text-forest'
                  }`}
                  aria-hidden="true"
                >
                  <Icon size={20} strokeWidth={2} />
                </span>
                <h3
                  className={`mt-5 text-balance text-[1.18rem] font-extrabold leading-[1.15] tracking-[-0.03em] ${
                    isDark ? 'text-paper' : 'text-ink'
                  }`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`mt-2.5 text-pretty text-sm leading-relaxed ${
                    isDark ? 'text-paper/75' : 'text-ink-soft'
                  }`}
                >
                  {feature.copy}
                </p>
              </li>
            );
          })}

          <li className="flex flex-col justify-between bg-amber p-6 text-forest-deep sm:p-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-forest-deep/75">
              See it in motion
            </p>
            <div className="mt-8">
              <h3 className="text-balance text-[1.35rem] font-extrabold leading-[1.08] tracking-[-0.035em]">
                The reading line is live on this page.
              </h3>
              <a
                href="#studio"
                className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold text-forest-deep"
              >
                <span className="border-b-2 border-forest-deep/30 pb-0.5 transition-colors group-hover:border-forest-deep">
                  Try the reading line
                </span>
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
