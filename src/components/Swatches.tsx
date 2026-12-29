import React from 'react';

export type Swatch = {
  name: string;
  value: string;
  token: string;
  use: string;
  ring?: boolean;
};

type Props = {
  items: Swatch[];
};

/** A compact palette board for the design-system reference pages. */
export default function Swatches({items}: Props) {
  return (
    <ul className="swatches">
      {items.map((item) => (
        <li key={item.name} className="swatches__item">
          <span
            className={`swatches__chip${item.ring ? ' swatches__chip--ring' : ''}`}
            style={{background: item.value}}
            aria-hidden="true"
          />
          <span className="swatches__name">{item.name}</span>
          <span className="swatches__token">{item.token}</span>
          <span className="swatches__hex">{item.value}</span>
          <span className="swatches__use">{item.use}</span>
        </li>
      ))}
    </ul>
  );
}
