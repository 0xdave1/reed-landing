import React from 'react';
import {getScreen} from '@site/src/data/screens';

type Props = {
  id: string;
  size?: 'sm' | 'md' | 'lg';
  caption?: boolean;
  alt?: string;
  className?: string;
};

/**
 * An authentic REED frame from the Figma reference, presented in a phone
 * frame. Use inside doc pages as <Screenshot id="03-home" />.
 */
export default function Screenshot({id, size = 'md', caption = true, alt, className}: Props) {
  const screen = getScreen(id);
  return (
    <figure className={`shot shot--${size}${className ? ` ${className}` : ''}`}>
      <div className="shot__device">
        <img
          src={screen.file}
          width={screen.width}
          height={screen.height}
          alt={alt ?? screen.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
      {caption && (
        <figcaption className="shot__caption">
          <span className="shot__frame">{screen.frame}</span>
          <span className="shot__name">{screen.title}</span>
        </figcaption>
      )}
    </figure>
  );
}
