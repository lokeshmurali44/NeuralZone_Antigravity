'use client';

import { useEffect, useRef } from 'react';
import s from './MissionControl.module.css';

const features = [
  {
    title: 'Mission Planning',
    body: 'Draw boundaries, define exclusion zones, and schedule clearing runs — from any device, anywhere.',
  },
  {
    title: 'Live Telemetry',
    body: 'Real-time GPS position, battery state, sensor health, and operational status across your entire fleet.',
  },
  {
    title: 'Remote Oversight',
    body: 'Sub-200ms LTE intervention. Take manual control when conditions change without leaving the office.',
  },
  {
    title: 'Performance Insights',
    body: 'Track acres cleared, fuel cost per cycle, and cumulative savings against manual operations.',
  },
];

export default function MissionControl() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const dashRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      const { gsap }         = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);
      if (!sectionRef.current || !dashRef.current) return;

      gsap.fromTo(
        dashRef.current,
        { opacity: 0, y: 48, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    };
    init();
  }, []);

  return (
    <section className={s.section} id="use-cases" aria-label="Mission control platform">
      <div ref={sectionRef} className={`wrap ${s.inner}`}>
        {/* Header */}
        <div className={s.header}>
          <p className="t-label">Platform</p>
          <h2 className={`t-display ${s.headline}`}>
            Software that<br />commands the field.
          </h2>
          <p className={`t-body ${s.sub}`}>
            Neuralzome is a complete autonomy platform. Every machine streams live data
            to a unified control surface built for precision field operations at scale.
          </p>
        </div>

        {/* Feature grid */}
        <div className={s.features}>
          {features.map((f) => (
            <div key={f.title} className={s.feature}>
              <h3 className={`t-title ${s.fTitle}`}>{f.title}</h3>
              <p className={`t-body ${s.fBody}`}>{f.body}</p>
            </div>
          ))}
        </div>

        {/* Dashboard mockup */}
        <div ref={dashRef} className={s.dash} style={{ opacity: 0 }}>
          {/* Top bar */}
          <div className={s.dashBar}>
            <div className={s.dashDot} />
            <span className={s.dashLabel}>NEURALZOME FIELD OPERATIONS</span>
            <div className={s.dashLive}>
              <div className={s.liveIndicator} />
              LIVE
            </div>
          </div>

          {/* Dashboard content */}
          <div className={s.dashContent}>
            {/* Left panel — field map */}
            <div className={s.mapPanel}>
              <svg viewBox="0 0 400 300" className={s.mapSvg} aria-label="Field map">
                {/* Field boundary */}
                <polygon
                  points="40,260 80,40 320,28 360,270"
                  fill="none"
                  stroke="rgba(200,169,106,0.3)"
                  strokeWidth="1.5"
                />
                {/* Path lines */}
                {[60, 100, 140, 180, 220, 260, 300].map((x, i) => (
                  <line
                    key={i}
                    x1={x} y1={i % 2 === 0 ? 56 : 250}
                    x2={x} y2={i % 2 === 0 ? 250 : 56}
                    stroke="rgba(200,169,106,0.12)"
                    strokeWidth="1"
                  />
                ))}
                {/* Robot position */}
                <circle cx="180" cy="155" r="8" fill="rgba(200,169,106,0.15)" />
                <circle cx="180" cy="155" r="4" fill="#C8A96A" />
              </svg>

              {/* Map stats */}
              <div className={s.mapStats}>
                <div className={s.mapStat}>
                  <span className={s.mapVal}>2.4</span>
                  <span className={s.mapLab}>ac/hr</span>
                </div>
                <div className={s.mapStatDiv} />
                <div className={s.mapStat}>
                  <span className={s.mapVal}>0.8</span>
                  <span className={s.mapLab}>km path left</span>
                </div>
                <div className={s.mapStatDiv} />
                <div className={s.mapStat}>
                  <span className={s.mapVal}>11:42</span>
                  <span className={s.mapLab}>ETA complete</span>
                </div>
              </div>
            </div>

            {/* Right panel — telemetry */}
            <div className={s.telemetry}>
              {[
                { key: 'Battery', value: '84%', bar: 84, ok: true },
                { key: 'GPS Signal', value: 'Strong', bar: 95, ok: true },
                { key: 'Blade RPM', value: '3,200', bar: 72, ok: true },
                { key: 'Slope Grade', value: '18°', bar: 43, ok: true },
                { key: 'Soil Moisture', value: 'Nominal', bar: 60, ok: true },
              ].map((t) => (
                <div key={t.key} className={s.telRow}>
                  <div className={s.telLeft}>
                    <div className={`${s.telStatus} ${t.ok ? s.telOk : s.telWarn}`} />
                    <span className={s.telKey}>{t.key}</span>
                  </div>
                  <div className={s.telBar}>
                    <div className={s.telBarFill} style={{ width: `${t.bar}%` }} />
                  </div>
                  <span className={s.telVal}>{t.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
