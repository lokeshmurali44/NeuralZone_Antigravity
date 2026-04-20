'use client';

import { useEffect, useRef } from 'react';
import s from './UseCases.module.css';

const cases = [
  { emoji: '🌳', tag: 'Orchards',          tagline: 'Tight-row automation.',          body: 'Navigate between tree rows as tight as 1.2m. Weed and floor-manage without root damage or operator fatigue.' },
  { emoji: '🍇', tag: 'Vineyards',         tagline: 'Vine-safe precision.',            body: 'Work between vine rows at controlled depth. GPS-guided to avoid root zones and protect canopy clearance.' },
  { emoji: '🌾', tag: 'Open Farmlands',    tagline: 'High-area throughput.',           body: 'High-throughput clearing of large flat or rolling fields. Multiple units coordinate to deliver fast area coverage.' },
  { emoji: '🔥', tag: 'Fire Prevention',   tagline: 'Defensible perimeter clearing.',  body: 'Clear dry grass and brush corridors before the season peaks. Autonomous, repeatable, and fully documented.' },
  { emoji: '📦', tag: 'Material Handling', tagline: 'Payload-ready platform.',         body: 'Configurable platform for light payload operations across complex terrain. Coming in the next hardware generation.' },
];

export default function UseCases() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const init = async () => {
      const { gsap }         = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 0.7,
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
    <section className={s.section} id="impact" aria-label="Use cases">
      <div className={`wrap ${s.inner}`}>
        {/* Header */}
        <div className={s.header}>
          <p className="t-label">Use Cases</p>
          <h2 className={`t-display ${s.headline}`}>
            Built for any field.<br />Optimised for every terrain.
          </h2>
          <p className={`t-body ${s.sub}`}>
            From tight vineyard corridors to open fire-break zones, Neuralzome
            machines adapt to the environment — not the other way around.
          </p>
        </div>

        {/* Cards */}
        <div className={s.grid} role="list">
          {cases.map((c, i) => (
            <div
              key={c.tag}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={s.card}
              role="listitem"
              style={{ opacity: 0 }}
            >
              <span className={s.emoji} aria-hidden>{c.emoji}</span>
              <div className={s.cardContent}>
                <span className={`t-caption ${s.tag}`}>{c.tag}</span>
                <h3 className={`t-title ${s.cardTitle}`}>{c.tagline}</h3>
                <p className={`t-body ${s.cardBody}`}>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
