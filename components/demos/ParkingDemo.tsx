'use client';

import { useState } from 'react';
import NumberFlow from '@number-flow/react';
import { cn } from '@/lib/utils';

export function ParkingDemo() {
  const [taken, setTaken] = useState([true, false, true, false, false]);
  const free = taken.filter((t) => !t).length;

  function toggle(index: number) {
    setTaken((bays) => bays.map((t, i) => (i === index ? !t : t)));
  }

  return (
    <div className="overflow-hidden rounded-md border border-line">
      <div className="grid aspect-[2/1] grid-cols-5 px-[6%] pt-[7%]">
        {taken.map((isTaken, i) => (
          <button
            key={i}
            type="button"
            onClick={() => toggle(i)}
            aria-label={`Space ${i + 1}, ${isTaken ? 'taken' : 'free'}`}
            className="-mr-0.5 flex h-[86%] cursor-pointer flex-col items-center justify-between border-x-2 border-drawing transition-colors hover:bg-hover"
          >
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
              <circle
                cx="10"
                cy="10"
                r="7"
                fill={isTaken ? 'none' : 'currentColor'}
                stroke="currentColor"
                strokeWidth={2}
              />
            </svg>
            <svg
              viewBox="0 0 60 110"
              aria-hidden="true"
              className={cn(
                'max-h-[76%] w-[62%] transition-[translate,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]',
                isTaken ? 'translate-y-0 opacity-100' : 'translate-y-[50px] opacity-0',
              )}
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinejoin="round"
            >
              <rect x="6" y="4" width="48" height="102" rx="16" />
              <path d="M13 36 q17 -10 34 0 l-4 15 h-26 z M16 84 h28 l3 10 q-17 6 -34 0 z" />
            </svg>
          </button>
        ))}
      </div>
      <div className="flex min-h-[69px] flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <span className="text-muted">
          {/* Screen readers get plain text; the rolling digit is only visual. */}
          <span role="status" className="sr-only">
            {free} of {taken.length} spaces free
          </span>
          <span aria-hidden="true">
            <NumberFlow value={free} /> of {taken.length} spaces free
          </span>
        </span>
        <span>Tap a space to park</span>
      </div>
    </div>
  );
}
