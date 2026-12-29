import React from 'react';
import Link from '@docusaurus/Link';
import {SCREEN_ORDER, SCREENS} from '@site/src/data/screens';

type Props = {
  ids?: readonly string[];
  links?: Record<string, string>;
  variant?: 'strip' | 'grid';
  size?: 'sm' | 'md';
};

/**
 * The filmstrip of authentic frames. Used on the landing page and the tour,
 * and in `grid` form for the design reference. Pass `links` to turn each
 * frame into a doorway to the page that documents it.
 */
export default function ScreenStrip({ids = SCREEN_ORDER, links, variant = 'strip', size = 'sm'}: Props) {
  return (
    <div className={`strip strip--${variant} strip--${size}`} role="list">
      {ids.map((id) => {
        const screen = SCREENS[id];
        if (!screen) return null;
        const number = SCREEN_ORDER.indexOf(id as (typeof SCREEN_ORDER)[number]) + 1;
        const href = links?.[id];
        const body = (
          <>
            <span className="strip__device">
              <img
                src={screen.file}
                width={screen.width}
                height={screen.height}
                alt={screen.alt}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="strip__meta">
              <span className="strip__num">{String(number).padStart(2, '0')}</span>
              <span className="strip__name">{screen.title}</span>
            </span>
          </>
        );
        if (href && href.startsWith('#')) {
          return (
            <a key={id} href={href} className="strip__item strip__item--link" role="listitem">
              {body}
            </a>
          );
        }
        return href ? (
          <Link key={id} to={href} className="strip__item strip__item--link" role="listitem">
            {body}
          </Link>
        ) : (
          <div key={id} className="strip__item" role="listitem">
            {body}
          </div>
        );
      })}
    </div>
  );
}
