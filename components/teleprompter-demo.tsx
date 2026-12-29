'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { ReedMark } from '@/components/logo';

const SCRIPT = [
  'Good morning everyone. Today we are sharing three milestones from our engineering team.',
  'First, we rebuilt our scrolling engine from the ground up so every word glides at a steady, predictable cadence.',
  'Second, we placed your script right beside the camera lens — eliminating eye drift so your delivery feels natural and direct.',
  'Finally, you can adjust your reading pace, font weight, and countdown in seconds before every take.',
  'That is the update. Thank you for building with us — and for reading every word out loud.',
];

const TOTAL_WORDS = SCRIPT.join(' ').trim().split(/\s+/).length;
const DEFAULT_WPM = 145;
const MIN_WPM = 80;
const MAX_WPM = 240;
// Keep in sync with --tp-line in globals.css.
const READING_LINE_RATIO = 0.34;

function formatClock(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.round(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function TeleprompterDemo() {
  const [wpm, setWpm] = useState(DEFAULT_WPM);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  const viewportRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const progressRef = useRef(0);
  const activeRef = useRef(0);
  const layoutRef = useRef<{max: number; tops: number[]}>({max: 0, tops: []});
  const durationRef = useRef((TOTAL_WORDS / DEFAULT_WPM) * 60_000);
  const rafRef = useRef<number | null>(null);
  const lastPaintRef = useRef(0);

  const duration = (TOTAL_WORDS / wpm) * 60_000;
  durationRef.current = duration;

  const renderAt = useCallback((value: number, commitState: boolean) => {
    const inner = innerRef.current;
    const viewport = viewportRef.current;
    const {max, tops} = layoutRef.current;

    if (inner) {
      inner.style.transform = `translate3d(0, ${(-value * max).toFixed(2)}px, 0)`;
    }

    if (commitState && viewport) {
      const readingPoint = value * max + viewport.clientHeight * READING_LINE_RATIO;
      let next = 0;
      for (let index = 0; index < tops.length; index += 1) {
        if (tops[index] <= readingPoint + 1) next = index;
      }
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    }
  }, []);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const inner = innerRef.current;
    if (!viewport || !inner) return;

    const max = Math.max(0, inner.scrollHeight - viewport.clientHeight);
    const tops = paragraphRefs.current.map((node) => (node ? node.offsetTop : 0));
    layoutRef.current = {max, tops};
    renderAt(progressRef.current, true);
  }, [renderAt]);

  useEffect(() => {
    measure();

    const viewport = viewportRef.current;
    const inner = innerRef.current;
    const observer = new ResizeObserver(measure);
    if (viewport) observer.observe(viewport);
    if (inner) observer.observe(inner);

    document.fonts?.ready.then(measure).catch(() => {});

    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (!playing) return;

    let last = performance.now();

    const tick = (now: number) => {
      // Cap a single step so returning to a background tab does not jump the script.
      const delta = Math.min(now - last, 120);
      last = now;

      const next = Math.min(1, progressRef.current + delta / durationRef.current);
      progressRef.current = next;

      const shouldPaint = now - lastPaintRef.current > 90 || next >= 1;
      renderAt(next, shouldPaint);

      if (shouldPaint) {
        lastPaintRef.current = now;
        setProgress(next);
      }

      if (next >= 1) {
        setPlaying(false);
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [playing, renderAt]);

  const pause = useCallback(() => {
    setPlaying(false);
    setProgress(progressRef.current);
    renderAt(progressRef.current, true);
  }, [renderAt]);

  const togglePlay = () => {
    if (playing) {
      pause();
      return;
    }

    if (progressRef.current >= 0.999) {
      progressRef.current = 0;
      activeRef.current = 0;
      setActive(0);
      setProgress(0);
      renderAt(0, true);
    }

    lastPaintRef.current = 0;
    setPlaying(true);
  };

  const restart = () => {
    progressRef.current = 0;
    lastPaintRef.current = 0;
    renderAt(0, true);
    setProgress(0);
  };

  const status = playing
    ? 'Playing'
    : progress >= 0.999
      ? 'Completed'
      : progress > 0
        ? 'Paused'
        : 'Ready';

  const elapsed = progress * duration;
  const sliderFill = ((wpm - MIN_WPM) / (MAX_WPM - MIN_WPM)) * 100;

  return (
    <div
      role="group"
      aria-label="Interactive REED teleprompter demo"
      className="mx-auto max-w-4xl overflow-hidden rounded-[1.75rem] border border-mint/15 bg-studio shadow-[0_40px_90px_-32px_rgba(0,0,0,0.75)] sm:rounded-[2rem]"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <ReedMark className="h-6 w-6 shrink-0" tone="dark" />
          <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-paper/65 sm:text-[11px] sm:tracking-[0.18em]">
            <span className="sm:hidden">Reading</span>
            <span className="hidden sm:inline">Reading Studio</span>
          </span>
          <span className="hidden truncate text-xs font-semibold text-paper/55 sm:inline">
            Q4 Product Keynote
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-paper/12 bg-paper/[0.04] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-paper/70">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              playing ? 'bg-amber' : status === 'Completed' ? 'bg-mint' : 'bg-paper/40'
            }`}
            aria-hidden="true"
          />
          <span aria-live="polite">{status}</span>
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        className="h-[3px] w-full bg-paper/10"
      >
        <div
          className="h-full bg-mint"
          style={{width: `${progress * 100}%`}}
        />
      </div>

      <div ref={viewportRef} className="tp-viewport relative overflow-hidden bg-studio">
        <div ref={innerRef} className="tp-inner relative px-5 sm:px-10 lg:px-14">
          {SCRIPT.map((paragraph, index) => (
            <p
              key={paragraph}
              ref={(node) => {
                paragraphRefs.current[index] = node;
              }}
              className={`border-l-[3px] pl-4 text-[1.0625rem] font-semibold leading-[1.56] tracking-[-0.012em] transition-colors duration-300 sm:pl-5 sm:text-[1.375rem] lg:text-[1.625rem] ${
                index === active
                  ? 'border-amber text-paper'
                  : index < active
                    ? 'border-transparent text-paper/50'
                    : 'border-transparent text-paper/65'
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="border-t border-paper/10 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex h-11 min-w-[6.4rem] items-center justify-center gap-2 rounded-xl bg-mint px-4 text-sm font-extrabold text-forest-deep transition-colors hover:bg-mint-soft focus-visible:outline-amber sm:h-12 sm:min-w-[7.25rem] sm:px-5"
            aria-label={
              playing
                ? 'Pause teleprompter'
                : status === 'Completed'
                  ? 'Replay teleprompter from the start'
                  : 'Play teleprompter'
            }
          >
            {playing ? (
              <Pause size={17} fill="currentColor" aria-hidden="true" />
            ) : (
              <Play size={17} fill="currentColor" aria-hidden="true" />
            )}
            {playing ? 'Pause' : status === 'Completed' ? 'Replay' : 'Play'}
          </button>

          <button
            type="button"
            onClick={restart}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-paper/15 text-paper/80 transition-colors hover:border-paper/30 hover:bg-paper/[0.05] hover:text-paper focus-visible:outline-amber sm:h-12 sm:w-12"
            aria-label="Restart from the top"
          >
            <RotateCcw size={17} aria-hidden="true" />
          </button>

          <p className="ml-auto text-right text-xs font-semibold tabular-nums text-paper/55">
            {formatClock(elapsed)}
            <span className="mx-1 text-paper/25">/</span>
            {formatClock(duration)}
          </p>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-4">
            <label
              htmlFor="demo-pace"
              className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-paper/60 sm:text-[11px]"
            >
              Reading pace
            </label>
            <output
              htmlFor="demo-pace"
              className="text-sm font-extrabold tabular-nums text-mint"
            >
              {wpm} <span className="text-[11px] font-semibold text-paper/50">wpm</span>
            </output>
          </div>
          <input
            id="demo-pace"
            type="range"
            min={MIN_WPM}
            max={MAX_WPM}
            step={5}
            value={wpm}
            onChange={(event) => setWpm(Number(event.target.value))}
            aria-valuetext={`${wpm} words per minute`}
            className="tp-range mt-2.5 w-full"
            style={{'--fill': `${sliderFill}%`} as CSSProperties}
          />
        </div>
      </div>
    </div>
  );
}
