import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useHistory} from '@docusaurus/router';
import {Search as SearchIcon, CornerDownLeft, X} from 'lucide-react';

type Entry = {
  title: string;
  section: string;
  url: string;
  text: string;
};

type Hit = Entry & {score: number};

let indexCache: Entry[] | null = null;
let indexRequest: Promise<Entry[]> | null = null;

function loadIndex(): Promise<Entry[]> {
  if (indexCache) return Promise.resolve(indexCache);
  if (!indexRequest) {
    indexRequest = fetch('/search-index.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Entry[]) => {
        indexCache = Array.isArray(data) ? data : [];
        return indexCache;
      })
      .catch(() => []);
  }
  return indexRequest;
}

const QUICK_LINKS: Entry[] = [
  {title: 'Welcome to REED', section: 'Start here', url: '/docs/', text: 'What REED is and how this guide is organised.'},
  {title: 'A tour of REED', section: 'Getting started', url: '/docs/getting-started/tour', text: 'The eleven reference frames, screen by screen.'},
  {title: 'Teleprompter setup', section: 'Studio', url: '/docs/studio/setup', text: 'Reading speed, font, countdown and destination.'},
  {title: 'Reading Studio', section: 'Studio', url: '/docs/studio/reading-studio', text: 'The dark reading surface and its states.'},
  {title: 'Android overlay', section: 'Studio', url: '/docs/studio/android-overlay', text: 'Floating the teleprompter over any camera app.'},
  {title: 'Design reference', section: 'Reference', url: '/docs/reference/design-reference', text: 'All eleven frames, tokens and states from Figma.'},
];

function search(entries: Entry[], query: string): Hit[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const hits: Hit[] = [];
  for (const entry of entries) {
    const haystack = `${entry.title} ${entry.section} ${entry.text}`.toLowerCase();
    if (!tokens.every((token) => haystack.includes(token))) continue;
    let score = 0;
    const title = entry.title.toLowerCase();
    const section = entry.section.toLowerCase();
    for (const token of tokens) {
      if (title.includes(token)) score += 6;
      if (section.includes(token)) score += 4;
      score += Math.min(entry.text.toLowerCase().split(token).length - 1, 3);
    }
    hits.push({...entry, score});
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 8);
}

function Snippet({text, tokens}: {text: string; tokens: string[]}) {
  const lower = text.toLowerCase();
  let at = -1;
  for (const token of tokens) {
    const found = lower.indexOf(token);
    if (found >= 0 && (at < 0 || found < at)) at = found;
  }
  if (at < 0) at = 0;
  const start = Math.max(0, at - 42);
  const slice = `${start > 0 ? '…' : ''}${text.slice(start, start + 150)}${start + 150 < text.length ? '…' : ''}`;
  if (!tokens.length) return <>{slice}</>;
  const pattern = new RegExp(`(${tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  const parts = slice.split(pattern);
  return (
    <>
      {parts.map((part, i) =>
        tokens.includes(part.toLowerCase()) ? <mark key={i}>{part}</mark> : <React.Fragment key={i}>{part}</React.Fragment>,
      )}
    </>
  );
}

export default function SearchModal({onClose}: {onClose: () => void}) {
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<Entry[]>(indexCache ?? []);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const history = useHistory();

  useEffect(() => {
    let alive = true;
    loadIndex().then((data) => {
      if (alive) setEntries(data);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const tokens = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const results = useMemo(() => (tokens.length ? search(entries, query) : QUICK_LINKS), [entries, query, tokens.length]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const go = useCallback(
    (url: string) => {
      onClose();
      history.push(url);
    },
    [history, onClose],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const hit = results[active];
      if (hit) go(hit.url);
    }
  };

  return (
    <div className="search-overlay" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-panel" role="dialog" aria-modal="true" aria-label="Search REED docs" onKeyDown={onKeyDown}>
        <div className="search-panel__field">
          <SearchIcon size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the guide — try “reading speed”, “overlay”, “countdown”…"
            aria-label="Search REED docs"
            aria-controls="search-results"
            aria-activedescendant={results.length ? `search-hit-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="search-panel__close" onClick={onClose} aria-label="Close search">
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="search-panel__body" id="search-results" role="listbox" aria-label="Search results">
          {!tokens.length && <p className="search-panel__hint">Jump to</p>}
          {results.map((hit, i) => (
            <button
              key={`${hit.url}-${i}`}
              id={`search-hit-${i}`}
              type="button"
              role="option"
              aria-selected={i === active}
              className={`search-hit${i === active ? ' search-hit--on' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(hit.url)}>
              <span className="search-hit__eyebrow">
                {hit.title} <span aria-hidden="true">/</span> {hit.section}
              </span>
              <span className="search-hit__snippet">
                <Snippet text={hit.text} tokens={tokens} />
              </span>
            </button>
          ))}
          {tokens.length > 0 && results.length === 0 && (
            <p className="search-panel__empty">
              Nothing for “{query}”. Try a control name such as “countdown” or a screen such as “review”.
            </p>
          )}
        </div>

        <div className="search-panel__foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> to move
          </span>
          <span>
            <kbd>
              <CornerDownLeft size={11} aria-hidden="true" />
            </kbd>{' '}
            to open
          </span>
          <span>
            <kbd>esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}
