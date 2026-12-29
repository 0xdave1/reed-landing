import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ScreenStrip from '@site/src/components/ScreenStrip';
import {
  ArrowRight,
  Camera,
  Layers,
  PenLine,
  PlayCircle,
  ScanLine,
  Settings2,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';

const SCREEN_LINKS: Record<string, string> = {
  '01-splash': '/docs/getting-started/install',
  '02-onboarding': '/docs/getting-started/install',
  '03-home': '/docs/getting-started/tour',
  '04-scripts': '/docs/scripts/library',
  '05-script-editor': '/docs/scripts/writing',
  '06-teleprompter-setup': '/docs/studio/setup',
  '07-reading-studio': '/docs/studio/reading-studio',
  '08-android-overlay': '/docs/studio/android-overlay',
  '09-camera-studio': '/docs/studio/camera-studio',
  '10-recording-review': '/docs/studio/review',
  '11-settings': '/docs/settings/reference',
};

const STAGES = [
  {
    step: '01 · Prepare',
    title: 'Prepare',
    icon: PenLine,
    text: 'Write or paste your script in seconds. REED counts the words, estimates the read and keeps every draft autosaved.',
    links: [
      {label: 'Preparing a script', to: '/docs/scripts/writing'},
      {label: 'The sample script', to: '/docs/scripts/sample-script'},
    ],
  },
  {
    step: '02 · Position',
    title: 'Position',
    icon: SlidersHorizontal,
    text: 'Set pace, font, spacing and colour — then decide where the script lives: the Reading Studio, a floating window or beside the lens.',
    links: [
      {label: 'Teleprompter setup', to: '/docs/studio/setup'},
      {label: 'Settings reference', to: '/docs/settings/reference'},
    ],
  },
  {
    step: '03 · Perform',
    title: 'Perform',
    icon: Camera,
    text: 'Read at a steady cadence, record with the script pinned near the camera, and review the take before it ever leaves the app.',
    links: [
      {label: 'Reading Studio', to: '/docs/studio/reading-studio'},
      {label: 'Camera Studio', to: '/docs/studio/camera-studio'},
    ],
  },
];

const PATHS = [
  {
    kicker: 'Studio',
    title: 'Teleprompter setup',
    text: 'Reading speed, font size, weight, alignment, line spacing, colour, countdown and destination — every control on the setup screen.',
    to: '/docs/studio/setup',
    icon: SlidersHorizontal,
  },
  {
    kicker: 'Studio',
    title: 'Reading Studio',
    text: 'The dark reading surface, the amber reading line, and the five states a session moves through.',
    to: '/docs/studio/reading-studio',
    icon: ScanLine,
  },
  {
    kicker: 'Studio',
    title: 'Android overlay',
    text: 'Float the script over any camera app. Expanded and minimised states, Pause, Opacity and drag.',
    to: '/docs/studio/android-overlay',
    icon: Layers,
  },
  {
    kicker: 'Studio',
    title: 'Camera Studio & Review',
    text: 'Record with the script beside the lens, then watch the take and choose Retake or Save to Photos.',
    to: '/docs/studio/camera-studio',
    icon: PlayCircle,
  },
  {
    kicker: 'Scripts',
    title: 'The script library',
    text: 'Search, filter and organise every script — Recent and Saved library, note filters and overflow actions.',
    to: '/docs/scripts/library',
    icon: PenLine,
  },
  {
    kicker: 'Settings',
    title: 'Settings reference',
    text: 'Reading preferences, display, playback and general options — the defaults every new session inherits.',
    to: '/docs/settings/reference',
    icon: Settings2,
  },
  {
    kicker: 'Reference',
    title: 'Design reference',
    text: 'All eleven Figma frames in one place, with the palette, type and state legends REED is built from.',
    to: '/docs/reference/design-reference',
    icon: Sparkles,
  },
  {
    kicker: 'Developers',
    title: 'Build the docs site',
    text: 'How this site is put together: tokens, the annotated screenshot system, search and the build pipeline.',
    to: '/developers',
    icon: Layers,
  },
];

export default function Home() {
  return (
    <Layout
      title="Official documentation"
      description="REED is the Android teleprompter that keeps your script beside the camera lens. Prepare. Position. Perform. — the complete guide, documented from the V1 Figma reference.">
      <main className="landing">
        <section className="hero">
          <div className="hero__copy">
            <p className="hero__eyebrow">REED Docs · V2.4 reference</p>
            <h1 className="hero__title">
              Prepare. Position.
              <span>Perform.</span>
            </h1>
            <p className="hero__lead">
              REED is the Android teleprompter that keeps your script <strong>beside the camera lens</strong> — so
              you speak naturally on camera without memorising a single line. This guide documents every screen,
              control and state from the real Figma reference.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to="/docs/getting-started/install">
                Start the guide
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="btn btn--ghost" to="/docs/getting-started/tour">
                Tour the 11 screens
              </Link>
            </div>
            <p className="hero__note">
              <span>11 frames documented</span>
              <span>4 studio surfaces</span>
              <span>Built from Figma</span>
            </p>
          </div>

          <div className="hero__art">
            <figure className="board">
              <Link to="/docs/reference/design-reference" className="board__link" aria-label="Open the design reference">
                <span className="board__frame">
                  <img
                    src="/img/screens/figma-reference.png"
                    width={1365}
                    height={479}
                    alt="The REED Figma reference board: eleven phone frames from Splash to Settings on a dark canvas."
                  />
                </span>
              </Link>
              <figcaption className="board__caption">
                The V1 reference board — eleven frames, one flow: Splash → Onboarding → Home → Scripts → Editor →
                Setup → Reading Studio → Overlay → Camera Studio → Review → Settings.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="band" aria-labelledby="frames-title">
          <div className="band__head">
            <div>
              <p className="section-eyebrow">Every screen, documented in place</p>
              <h2 className="section-title" id="frames-title">
                Eleven frames. One take.
              </h2>
            </div>
            <Link className="btn btn--ghost" to="/docs/getting-started/tour">
              Take the tour
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="band__strip">
            <ScreenStrip links={SCREEN_LINKS} />
          </div>
        </section>

        <section className="stages" aria-labelledby="stages-title">
          <p className="section-eyebrow">The spine of the product</p>
          <h2 className="section-title" id="stages-title">
            Three moves, every session.
          </h2>
          <p className="section-lead">
            REED organises everything around the three verbs on its splash screen. Read the guide in the same order
            and you will have made your first take before you finish.
          </p>
          <div className="stage-grid">
            {STAGES.map((stage) => (
              <article key={stage.step} className="stage-card">
                <div className="stage-card__top">
                  <span className="stage-card__icon">
                    <stage.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="stage-card__step">{stage.step}</span>
                </div>
                <h3 className="stage-card__title">{stage.title}</h3>
                <p className="stage-card__text">{stage.text}</p>
                <div className="stage-card__links">
                  {stage.links.map((link) => (
                    <Link key={link.to} className="stage-card__link" to={link.to}>
                      {link.label}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="paths" aria-labelledby="paths-title">
          <p className="section-eyebrow">Where to next</p>
          <h2 className="section-title" id="paths-title">
            Read by surface.
          </h2>
          <div className="path-grid">
            {PATHS.map((path) => (
              <Link key={path.to} to={path.to} className="path-card">
                <span className="path-card__kicker">{path.kicker}</span>
                <span className="path-card__title">
                  {path.title}
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
                <span className="path-card__text">{path.text}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="landing-close" aria-labelledby="close-title">
          <div className="landing-close__inner">
            <div>
              <p className="landing-close__eyebrow">Ready when you are</p>
              <h2 className="landing-close__title" id="close-title">
                Your words. Your camera. Your flow.
              </h2>
            </div>
            <div className="landing-close__actions">
              <Link className="btn btn--primary" to="/docs/getting-started/first-take">
                Make your first take
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="btn btn--ghost" to="/developers">
                Developer guide
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
