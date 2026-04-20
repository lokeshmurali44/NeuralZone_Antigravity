'use client';

import { useEffect, useRef } from 'react';
import s from './TerrainSection.module.css';

const problems = [
  {
    n: '01',
    title: 'Steep Slopes',
    body: 'Grades above 25° stop conventional mowers. Human operators face rollover risk. Work halts.',
  },
  {
    n: '02',
    title: 'Dense Overgrowth',
    body: 'Thick brush and multi-stem vegetation clog mechanical cutters. Manual intervention required.',
  },
  {
    n: '03',
    title: 'Narrow Row Access',
    body: 'Vine spacing of 1.2–1.8m eliminates ride-on options entirely. Hand tools become the only choice.',
  },
  {
    n: '04',
    title: 'Seasonal Labour',
    body: 'Labour shortages drive cost up 40%. Human-operated cycles run 2–3× longer than necessary.',
  },
];

export default function TerrainSection() {
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const init = async () => {
      const { gsap }         = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    };
    init();
  }, []);

  return (
    <section className={s.section} id="technology" aria-label="Terrain challenges">
      <div className={`wrap ${s.inner}`}>
        {/* Header */}
        <div className={s.header}>
          <p className="t-label">The Challenge</p>
          <h2 className={`t-display ${s.headline}`}>
            Where conventional<br />equipment fails.
          </h2>
          <p className={`t-body ${s.sub}`}>
            Modern farms operate in conditions machines weren't built for.
            Neuralzome exists to change that.
          </p>
        </div>

        {/* Problem rows */}
        <div className={s.rows} role="list">
          {problems.map((p, i) => (
            <div
              key={p.n}
              ref={(el) => { rowRefs.current[i] = el; }}
              className={s.row}
              role="listitem"
            >
              <span className={s.num}>{p.n}</span>
              <h3 className={`t-title ${s.rowTitle}`}>{p.title}</h3>
              <p className={`t-body ${s.rowBody}`}>{p.body}</p>
            </div>
          ))}
        </div>

        {/* Closing statement */}
        <div className={s.statement}>
          <div className={s.stDivider} />
          <p className={`t-headline ${s.stText}`}>
            Neuralzome machines operate where others park.
          </p>
        </div>
      </div>
    </section>
  );
}
