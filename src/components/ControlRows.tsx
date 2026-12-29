import React from 'react';

export type ControlRow = {
  label: string;
  value?: string;
  text: string;
};

type Props = {
  rows: ControlRow[];
  title?: string;
  eyebrow?: string;
};

/**
 * A control reference styled after the REED Settings screen: the control
 * name on the left, its value on the right in mono, and one sentence of
 * explanation underneath. Use for anything the app lets you set.
 */
export default function ControlRows({rows, title, eyebrow}: Props) {
  return (
    <div className="controls">
      {(title || eyebrow) && (
        <div className="controls__head">
          {eyebrow && <span className="controls__eyebrow">{eyebrow}</span>}
          {title && <span className="controls__title">{title}</span>}
        </div>
      )}
      <dl className="controls__card">
        {rows.map((row) => (
          <div key={row.label} className="controls__row">
            <dt className="controls__label">{row.label}</dt>
            {row.value && <dd className="controls__value">{row.value}</dd>}
            <dd className="controls__text">{row.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
