/**
 * The REED V1 screen registry.
 *
 * Every entry is one authentic frame from the REED Figma reference
 * (see static/img/screens/figma-reference.png). `width`/`height` are the
 * frame's proportions; `callouts` are positioned in percent of the image
 * box (x → right, y → down) and were measured from the reference pixels.
 *
 * The guide pages, the tour, and the design-reference page all read from
 * this one file, so captions and annotation positions only ever change here.
 */

export type Callout = {
  x: number;
  y: number;
  title: string;
  text: string;
};

export type Screen = {
  id: string;
  frame: string;
  title: string;
  file: string;
  width: number;
  height: number;
  alt: string;
  summary: string;
  callouts: Callout[];
};

const img = (id: string) => `/img/screens/${id}.png`;

export const SCREENS: Record<string, Screen> = {
  '01-splash': {
    id: '01-splash',
    frame: 'Frame 1 · Splash',
    title: 'Splash',
    file: img('01-splash'),
    width: 102,
    height: 260,
    alt: 'REED splash screen: deep green mark, REED wordmark, tagline Prepare. Position. Perform., and a loading line.',
    summary:
      'The mark, the promise — Prepare. Position. Perform. — and a single loading line while the workspace opens.',
    callouts: [
      {x: 50, y: 63, title: 'The mark', text: 'Deep green tile with three script lines; the amber line is the one you are reading.'},
      {x: 50, y: 74, title: 'Prepare. Position. Perform.', text: 'The three stages of every REED take, and the spine of this guide.'},
      {x: 50, y: 94, title: 'Loading line', text: 'A quiet progress line shows the workspace is opening.'},
    ],
  },

  '02-onboarding': {
    id: '02-onboarding',
    frame: 'Frame 2 · Onboarding',
    title: 'Onboarding',
    file: img('02-onboarding'),
    width: 114,
    height: 260,
    alt: 'Onboarding step 1 of 3: a PREPARE script card (165 words, 1m 35s, Autosaved) above the headline Your words. Your camera. Your flow.',
    summary:
      'A three-step introduction — 01 Prepare, 02 Position, 03 Perform — that previews the product on the first screen.',
    callouts: [
      {x: 50, y: 37, title: 'Script card preview', text: '“01 · PREPARE” shows a real script card: 165 words · 1m 35s, marked Autosaved.'},
      {x: 50, y: 55, title: 'The promise', text: '“Your words. Your camera. Your flow.” — one sentence that names the whole product.'},
      {x: 88, y: 3.5, title: 'Skip', text: 'Onboarding can be skipped from the header.'},
      {x: 50, y: 94, title: 'Continue', text: 'Advances to step 2 of 3; the dots above track progress.'},
    ],
  },

  '03-home': {
    id: '03-home',
    frame: 'Frame 3 · Home Dashboard',
    title: 'Home',
    file: img('03-home'),
    width: 114,
    height: 260,
    alt: 'REED home dashboard: greeting Good morning, Maya above Ready when you are., Create new script button, Open Studio button, and a Recent scripts list.',
    summary:
      '“Ready when you are.” — the home dashboard leads with two actions and picks up where your last script left off.',
    callouts: [
      {x: 50, y: 22, title: 'Create new script', text: 'The one primary action on the screen, filled in bottle green.'},
      {x: 50, y: 28.5, title: 'Open Studio', text: 'Secondary action: jump straight into the studio without touching a script.'},
      {x: 50, y: 40, title: 'Recent scripts', text: 'Sorted Recent or First-time; each card carries its word count, read time and date.'},
      {x: 50, y: 95, title: 'Tab bar', text: 'Home · Scripts · Studio · Settings — the whole app in four destinations.'},
    ],
  },

  '04-scripts': {
    id: '04-scripts',
    frame: 'Frame 4 · Scripts Library',
    title: 'Scripts library',
    file: img('04-scripts'),
    width: 114,
    height: 261,
    alt: 'Scripts library: Your scripts heading with New script button, a search field, filter chips All 6, No notes, Empty, a Recent list and a Saved library list.',
    summary:
      'Every script you own, grouped into Recent and Saved library, searchable by title or keyword, and filterable.',
    callouts: [
      {x: 80, y: 9, title: 'New script', text: 'Opens a blank script in the editor.'},
      {x: 46, y: 16, title: 'Search', text: 'Search scripts by title or keyword.'},
      {x: 27, y: 21, title: 'Filter chips', text: 'All 6 · No notes · Empty — the selected chip is filled mint.'},
      {x: 48, y: 41, title: 'Script card', text: 'Word count, read time and date sit under the title; the overflow menu holds rename and delete.'},
      {x: 30, y: 64, title: 'Sections', text: 'Recent falls away into the Saved library as weeks pass.'},
    ],
  },

  '05-script-editor': {
    id: '05-script-editor',
    frame: 'Frame 5 · Script Editor',
    title: 'Script editor',
    file: img('05-script-editor'),
    width: 114,
    height: 260,
    alt: 'Script editor for Q4 Product Keynote: Saved status, Done button, 412 words · 2m read, Prepare Studio link, script body, and a bottom toolbar with Paste new, Clear formatting and Discard.',
    summary:
      'Plain text, counted live. The editor knows how long a script will take to read before you ever open the studio.',
    callouts: [
      {x: 62, y: 3, title: 'Saved', text: 'Autosave status sits next to Done; edits are written as you type.'},
      {x: 85, y: 3, title: 'Done', text: 'Closes the editor and returns to Scripts.'},
      {x: 30, y: 13, title: 'Reading estimate', text: '412 words · 2m read, recalculated with every edit.'},
      {x: 82, y: 13, title: 'Prepare Studio →', text: 'Carries this script into Teleprompter setup.'},
      {x: 50, y: 70, title: 'Script body', text: 'Paragraphs are kept as written — one paragraph per beat of the take.'},
      {x: 28, y: 96, title: 'Bottom toolbar', text: 'Paste new · Clear formatting · Discard — everything that changes the whole script lives here.'},
    ],
  },

  '06-teleprompter-setup': {
    id: '06-teleprompter-setup',
    frame: 'Frame 6 · Teleprompter Setup',
    title: 'Teleprompter setup',
    file: img('06-teleprompter-setup'),
    width: 114,
    height: 336,
    alt: 'Teleprompter setup screen with READING controls (Reading speed 145 wpm, Font size 32px, Weight Medium 500, Alignment, Line spacing Balanced 1.5x, Text color, Reading width All) and PLAYBACK & DISPLAY controls (Countdown 3s, Remember reading position, Text mirroring, Background transparency, Positioning).',
    summary:
      'Six reading controls and five playback controls decide how the script will look and move before a session starts.',
    callouts: [
      {x: 84, y: 13.5, title: 'Change script', text: 'Swap the script without leaving setup.'},
      {x: 88, y: 29, title: 'Reading speed', text: '145 wpm by default; the slider spans 40 to 240 words per minute.'},
      {x: 30, y: 37.5, title: 'Font size & weight', text: '32px and Medium (500) out of the box, adjustable in place.'},
      {x: 22, y: 44, title: 'Alignment & spacing', text: 'Left, centre or right; Balanced (1.5x) line spacing.'},
      {x: 82, y: 48.5, title: 'Text colour', text: 'Three swatches: pure white, soft mint, reading amber.'},
      {x: 50, y: 64, title: 'Countdown', text: 'None · 3s · 5s · 10s before the script starts moving. Positioning sits at Top-center (near lens).'},
      {x: 82, y: 68, title: 'Reading memory', text: 'Remember reading position picks up where the last session stopped.'},
      {x: 50, y: 86, title: 'Start teleprompter', text: 'The primary action. Below it, two direct destinations: iOS Camera and Android Overlay.'},
    ],
  },

  '07-reading-studio': {
    id: '07-reading-studio',
    frame: 'Frame 7 · Reading Studio',
    title: 'Reading Studio',
    file: img('07-reading-studio'),
    width: 114,
    height: 260,
    alt: 'Reading Studio dark screen with script text, the active paragraph marked by an amber bar, a Speed 145 wpm panel, and Play, restart and state controls.',
    summary:
      'The dark reading surface. Your whole script stays visible; a single amber bar marks the paragraph you are on.',
    callouts: [
      {x: 50, y: 3.5, title: 'Top bar', text: 'Close on the left, pace and time in the middle, fullscreen on the right.'},
      {x: 40, y: 12, title: 'Reading states', text: 'Ready → Countdown → Playing → Paused → Completed; the progress hairline fills in mint.'},
      {x: 50, y: 38, title: 'The reading line', text: 'The active paragraph gains an amber bar and brightens; the rest stays legible but quiet.'},
      {x: 50, y: 85, title: 'Speed panel', text: 'Fine-tune 145 wpm mid-session without leaving the studio.'},
      {x: 50, y: 93, title: 'Transport', text: 'Restart · Play/Pause · the current state on the right.'},
    ],
  },

  '08-android-overlay': {
    id: '08-android-overlay',
    frame: 'Frame 8 · Android Floating Window',
    title: 'Android overlay',
    file: img('08-android-overlay'),
    width: 114,
    height: 260,
    alt: 'Android camera view with a floating REED teleprompter window showing highlighted script text, Pause button and Opacity 60%, above PHOTO, VIDEO and PORTRAIT camera modes and a record button.',
    summary:
      'REED floats above any camera app: a draggable window of script with Pause and an opacity slider, over the viewfinder you already use.',
    callouts: [
      {x: 50, y: 9, title: 'Window states', text: 'Expanded · Minimized · Permission — the three states the overlay can be in.'},
      {x: 62, y: 15, title: 'Recording timer', text: 'The host camera keeps its own timer above the REED window.'},
      {x: 50, y: 40, title: 'The floating script', text: 'The active paragraph, with the next line dimmed underneath.'},
      {x: 50, y: 79, title: 'Pause · Opacity', text: 'Pause the scroll, set Opacity (60% shown) and drag the window by its handle.'},
      {x: 50, y: 91, title: 'Camera controls', text: 'PHOTO · VIDEO · PORTRAIT and record sit underneath the overlay, untouched.'},
    ],
  },

  '09-camera-studio': {
    id: '09-camera-studio',
    frame: 'Frame 9 · iOS Camera Studio',
    title: 'Camera Studio',
    file: img('09-camera-studio'),
    width: 114,
    height: 252,
    alt: 'Camera Studio recording view: a front-camera preview of a presenter with the teleprompter overlay pinned near the lens, a red recording timer 00:42, and stop and Review controls.',
    summary:
      'Record and read in one place: the script sits near the lens, the timer runs, and every take can go straight to Review.',
    callouts: [
      {x: 50, y: 4, title: 'Recording', text: 'The red dot and timer (00:42) confirm the take is rolling; flip camera sits on the right.'},
      {x: 42, y: 13, title: 'States', text: 'Recording · Ready · Permission denied — what the studio can be doing at any moment.'},
      {x: 50, y: 20, title: 'Script near the lens', text: '145 wpm and the active paragraph, pinned to the top centre of the preview.'},
      {x: 50, y: 94.5, title: 'Stop & Review', text: 'Stop ends the take; Review opens the recording player.'},
    ],
  },

  '10-recording-review': {
    id: '10-recording-review',
    frame: 'Frame 10 · Recording Review',
    title: 'Review take',
    file: img('10-recording-review'),
    width: 114,
    height: 260,
    alt: 'Review take screen: a video player showing the recorded presenter, title Q4 Product Keynote · Take 1, and buttons Retake and Save to Photos.',
    summary:
      'Watch the take before it leaves the app. Retake is one tap away; Save to Photos is the other.',
    callouts: [
      {x: 50, y: 3.5, title: 'Header', text: 'Back to Studio, the screen name, and the take duration.'},
      {x: 50, y: 62, title: 'Player & scrubber', text: 'Play inline; the scrubber shows position and total length.'},
      {x: 45, y: 71, title: 'Take details', text: 'Script title and take number, with length and quality underneath.'},
      {x: 50, y: 94, title: 'Retake or keep', text: 'Retake returns to Camera Studio; Save to Photos writes the take to your gallery.'},
    ],
  },

  '11-settings': {
    id: '11-settings',
    frame: 'Frame 11 · Settings',
    title: 'Settings',
    file: img('11-settings'),
    width: 114,
    height: 356,
    alt: 'Settings screen with Reading preferences (Default WPM 145, Default font size 32px, Font family Plus Jakarta Sans, Font weight Medium 500, Text alignment Left, Line spacing 1.5), Display, Playback and General sections.',
    summary:
      'Defaults for every new session: reading preferences, display, playback, and app-level options — all in one scannable list.',
    callouts: [
      {x: 45, y: 21, title: 'Reading preferences', text: 'Default WPM 145 · font size 32px · Plus Jakarta Sans · Medium (500) · Left · 1.5.'},
      {x: 50, y: 44, title: 'Display', text: 'Text colour Pure white, background transparency 70%, Mirroring, default window size.'},
      {x: 50, y: 65, title: 'Playback', text: 'Countdown 3 seconds, Remember reading position and Auto-start after countdown, both on.'},
      {x: 50, y: 80, title: 'General', text: 'Light theme for the app, dark for the studio; haptic feedback; version and support.'},
      {x: 84, y: 97, title: 'Current tab', text: 'The active tab is filled in green.'},
    ],
  },
};

export const SCREEN_ORDER = [
  '01-splash',
  '02-onboarding',
  '03-home',
  '04-scripts',
  '05-script-editor',
  '06-teleprompter-setup',
  '07-reading-studio',
  '08-android-overlay',
  '09-camera-studio',
  '10-recording-review',
  '11-settings',
] as const;

export type ScreenId = (typeof SCREEN_ORDER)[number];

export function getScreen(id: string): Screen {
  const screen = SCREENS[id];
  if (!screen) {
    throw new Error(`Unknown screen id "${id}". Known ids: ${SCREEN_ORDER.join(', ')}`);
  }
  return screen;
}
