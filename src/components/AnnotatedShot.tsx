import React from 'react';
import {getScreen, type Callout} from '@site/src/data/screens';

type Props = {
  id: string;
  callouts?: Callout[];
  size?: 'md' | 'lg';
  className?: string;
};

/**
 * An authentic screen with numbered markers laid over the real controls.
 * Markers are positioned in percent of the image box, so they scale with
 * the frame at every viewport width. The numbered legend sits beside it
 * on desktop and below it on narrow screens.
 */
export default function AnnotatedShot({id, callouts, size = 'lg', className}: Props) {
  const screen = getScreen(id);
  const items = callouts ?? screen.callouts;

  return (
    <figure className={`annotated annotated--${size}${className ? ` ${className}` : ''}`}>
      <div className="annotated__visual">
        <div className="annotated__device">
          <img
            src={screen.file}
            width={screen.width}
            height={screen.height}
            alt={screen.alt}
            loading="lazy"
            decoding="async"
          />
          {items.map((callout, index) => (
            <span
              key={`${callout.title}-${index}`}
              className="annotated__marker"
              style={{left: `${callout.x}%`, top: `${callout.y}%`}}
              aria-hidden="true">
              {index + 1}
            </span>
          ))}
        </div>
        <span className="annotated__frame">{screen.frame}</span>
      </div>
      <figcaption className="annotated__legend">
        <p className="annotated__title">{screen.title}</p>
        <p className="annotated__summary">{screen.summary}</p>
        <ol className="annotated__list">
          {items.map((callout, index) => (
            <li key={`${callout.title}-${index}`} className="annotated__item">
              <span className="annotated__num" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <p className="annotated__label">{callout.title}</p>
                <p className="annotated__text">{callout.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
