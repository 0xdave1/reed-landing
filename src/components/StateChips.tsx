import React from 'react';

type Props = {
  states: string[];
  active?: string;
  tone?: 'studio' | 'paper';
};

/**
 * The state legends REED uses in the studio frames — e.g. Ready · Countdown ·
 * Playing · Paused · Completed. The active state is filled like the app's
 * selected chip.
 */
export default function StateChips({states, active, tone = 'studio'}: Props) {
  return (
    <ul className={`states states--${tone}`} aria-label="States">
      {states.map((state) => (
        <li key={state} className={`states__chip${state === active ? ' states__chip--on' : ''}`}>
          {state}
        </li>
      ))}
    </ul>
  );
}
