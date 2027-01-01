"use client";

import { useMemo } from "react";

interface Stroke {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  keep: boolean;
  thinGroup: number; // 1, 2, 3, or 4 for progressive thinning
}

function createPrng(seed: number) {
  let a = seed;
  return () => {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateStubbleStrokes(
  count = 160,
  width = 800,
  height = 320,
  seed = 42
): Stroke[] {
  const rand = createPrng(seed);
  const strokes: Stroke[] = [];

  for (let i = 0; i < count; i++) {
    const x = 16 + rand() * (width - 32);
    const y = 16 + rand() * (height - 32);
    const len = 7 + rand() * 8;
    const angle = -Math.PI / 2 + (rand() - 0.5) * 0.45; // slight natural tilt
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    const keep = i % 5 === 0; // Always leave ~1 in 5 strokes
    const thinGroup = (i % 4) + 1;

    strokes.push({
      id: i,
      x1: Number(x.toFixed(1)),
      y1: Number(y.toFixed(1)),
      x2: Number(x2.toFixed(1)),
      y2: Number(y2.toFixed(1)),
      keep,
      thinGroup,
    });
  }

  return strokes;
}

interface StubbleFieldProps {
  className?: string;
  strokeColor?: string;
  strokeOpacity?: number;
  count?: number;
  seed?: number;
  showSweepLine?: boolean;
}

export function StubbleField({
  className = "",
  strokeColor = "var(--color-olive)",
  strokeOpacity = 0.2,
  count = 160,
  seed = 42,
  showSweepLine = true,
}: StubbleFieldProps) {
  const strokes = useMemo(
    () => generateStubbleStrokes(count, 800, 320, seed),
    [count, seed]
  );

  return (
    <svg
      viewBox="0 0 800 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke={strokeColor} strokeLinecap="round" strokeWidth="1.25">
        {strokes.map((s) => (
          <line
            key={s.id}
            x1={s.x1}
            y1={s.y1}
            x2={s.x2}
            y2={s.y2}
            strokeOpacity={strokeOpacity}
            data-stubble-stroke={s.keep ? "keep" : "thin"}
            data-stubble-group={s.keep ? undefined : s.thinGroup}
            data-stubble-x={s.x1}
          />
        ))}
      </g>
      {showSweepLine ? (
        <line
          data-stubble-line
          x1="0"
          y1="0"
          x2="0"
          y2="320"
          stroke="var(--color-leather)"
          strokeWidth="1.5"
          strokeOpacity="0"
        />
      ) : null}
    </svg>
  );
}
