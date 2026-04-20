'use client';

import { useEffect, useRef } from 'react';
import s from './ImpactSection.module.css';

const metrics = [
  { value: 340,  suffix: '%', label: 'Improvement in clearance speed vs. manual operation' },
  { value: 42,   suffix: '°', label: 'Maximum slope grade navigated autonomously' },
  { value: 8,    suffix: 'hr', label: 'Continuous field runtime on a single charge' },
  { value: 60,   suffix: '%', label: 'Reduction in seasonal labour dependency' },
];

function useCountUp(target: number, ref: React.RefObject<HTMLElement | null>, duration = 1800) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let start: number | null = null;
    let raf: number;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();

        const step = (ts: number) => {
          if (!start) start = ts;
          const prog = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - prog, 3);
          el.textContent = String(Math.floor(eased * target));
          if (prog < 1) raf = requestAnimationFrame(step);
          else el.textContent = String(target);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target, duration, ref]);
}

function Metric({ value, suffix, label }: (typeof metrics)[0]) {
  const numRef = useRef<HTMLSpanElement>(null);
  useCountUp(value, numRef);

  return (
    <div className={s.metric}>
      <div className={s.metricValue}>
        <span ref={numRef} className={s.num}>0</span>
        <span className={s.suffix}>{suffix}</span>
      </div>
      <p className={`t-body ${s.metricLabel}`}>{label}</p>
    </div>
  );
}

export default function ImpactSection() {
  return (
    <section className={s.section} aria-label="Impact metrics">
      <div className={`wrap ${s.inner}`}>
        {/* Header */}
        <div className={s.header}>
          <p className="t-label">Impact</p>
          <h2 className={`t-display ${s.headline}`}>
            Numbers that matter<br />to the bottom line.
          </h2>
        </div>

        {/* Metrics */}
        <div className={s.grid}>
          {metrics.map((m) => (
            <Metric key={m.label} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
