'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';

const POINTS = 240;
const REST =
  'M0 100 Q50 84 100 100 T200 100 T300 100 T400 100 T500 100 T600 100 T700 100 T800 100 T900 100 T1000 100 T1100 100 T1200 100';
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function SignalLine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const amp = useRef(new Float32Array(POINTS + 1)); // how disturbed each point is
  const calm = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [broken, setBroken] = useState(false);

  // Push the line at one spot. `at` is 0 to 1 across the width.
  function hit(at: number, power: number) {
    if (reducedMotion()) return;
    for (let i = 0; i <= POINTS; i++) {
      const d = (i / POINTS - at) / 0.035;
      amp.current[i] = Math.min(80, amp.current[i] + power * Math.exp(-d * d));
    }
  }

  function breakIt() {
    if (reducedMotion()) {
      setBroken(true);
      clearTimeout(calm.current);
      calm.current = setTimeout(() => setBroken(false), 1500);
      return;
    }
    hit(0.2 + Math.random() * 0.6, 80);
  }

  useEffect(() => {
    const svg = svgRef.current!;
    const path = pathRef.current!;
    const a = amp.current;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let visible = false;
    let wasBroken = false;

    function draw(now: number) {
      let d = '';
      let max = 0;
      for (let i = 0; i <= POINTS; i++) {
        max = Math.max(max, a[i]);
        const wave = Math.sin(i * 0.11 - now / 900) * 11 + Math.sin(i * 0.043 + now / 1700) * 7;
        const jolt = (i % 2 ? 1 : -1) * a[i] * (0.55 + 0.45 * Math.sin(now / 60 + i * 1.7));
        d += `${i ? 'L' : 'M'}${((i * 1200) / POINTS).toFixed(1)} ${(100 + wave + jolt).toFixed(1)}`;
        a[i] = a[i] < 0.2 ? 0 : a[i] * 0.972; // fade back to calm
      }
      path.setAttribute('d', d); // straight to the DOM: no React render per frame

      const isBroken = wasBroken ? max > 1.5 : max > 10;
      if (isBroken !== wasBroken) {
        wasBroken = isBroken;
        setBroken(isBroken);
      }
      raf = requestAnimationFrame(draw);
    }

    function sync() {
      cancelAnimationFrame(raf);
      if (mq.matches) {
        a.fill(0);
        wasBroken = false;
        setBroken(false);
        path.setAttribute('d', REST);
      } else if (visible) {
        raf = requestAnimationFrame(draw);
      }
    }

    // Only animate while the line is on screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(svg);
    mq.addEventListener('change', sync);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(calm.current);
      io.disconnect();
      mq.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className="mt-14">
      <svg
        ref={svgRef}
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-[200px] w-full cursor-crosshair"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          hit((e.clientX - r.left) / r.width, 14);
        }}
      >
        <path ref={pathRef} d={REST} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-2">
        <span className="text-muted">
          {broken ? 'Something broke. Finding the cause.' : 'Everything is running normally.'}
        </span>
        <Button onClick={breakIt}>Break something</Button>
      </div>
    </div>
  );
}
