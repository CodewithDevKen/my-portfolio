'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';

const pellets = [
  { x: 230, y: 160, delay: '0s' },
  { x: 262, y: 178, delay: '.2s' },
  { x: 298, y: 164, delay: '.1s' },
  { x: 330, y: 182, delay: '.35s' },
];

export function AquariumDemo() {
  const [feeding, setFeeding] = useState(false);
  const [fed, setFed] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function feed() {
    if (feeding) return;
    setFeeding(true);
    setFed((n) => n + 1);
    timer.current = setTimeout(() => setFeeding(false), 3200);
  }

  return (
    <div className="overflow-hidden rounded-md border border-line">
      <svg
        viewBox="0 0 560 280"
        role="img"
        aria-label="Line drawing of an aquarium with two fish and a sensor probe"
        className="block w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Water surface, sand, plants and the probe's cable */}
        <g className="stroke-drawing">
          <path d="M0 48 Q35 38 70 48 T140 48 T210 48 T280 48 T350 48 T420 48 T490 48 T560 48" />
          <path d="M0 250 Q140 236 280 250 T560 248" />
          <path d="M52 246 q-16 -34 0 -62 q14 -26 0 -52 M76 246 q14 -26 0 -50" />
          <path d="M500 0 V120" />
        </g>

        {/* Sensor probe */}
        <rect x="490" y="120" width="20" height="40" rx="4" />
        <circle cx="500" cy="140" r="3" fill="currentColor" />

        <g className="fish">
          <path d="M126 120 q36 -32 74 0 q-38 32 -74 0 l-26 -18 v36 z" />
          <circle cx="182" cy="115" r="2.5" fill="currentColor" />
        </g>
        <g className="fish" style={{ animationDuration: '22s', animationDelay: '-9s' }}>
          <path d="M156 196 q24 -22 52 0 q-28 22 -52 0 l-18 -13 v26 z" />
          <circle cx="195" cy="192" r="2" fill="currentColor" />
        </g>

        {feeding && (
          <g fill="currentColor" stroke="none">
            {pellets.map((p) => (
              <circle
                key={p.x}
                className="pellet"
                cx={p.x}
                cy={p.y}
                r="4"
                style={{ animationDelay: p.delay }}
              />
            ))}
          </g>
        )}
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <span role="status" className="text-muted">
          {fed === 0 ? 'Not fed yet' : fed === 1 ? 'Fed once' : `Fed ${fed} times`}
        </span>
        <Button onClick={feed}>Feed the fish</Button>
      </div>
    </div>
  );
}
