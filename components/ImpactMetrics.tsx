'use client';

import { useEffect, useRef } from 'react';
import styles from './ImpactMetrics.module.css';

const metrics = [
  { value: 12400, suffix: '+', label: 'Acres cleared', sub: 'in field operations to date' },
  { value: 68, suffix: '%', label: 'Cost reduction', sub: 'vs manual operation per cycle' },
  { value: 5800, suffix: '+', label: 'Hours saved', sub: 'across active deployments' },
  { value: 3.2, suffix: '×', label: 'Faster operations', sub: 'compared to conventional mowing' },
];

function CountUp({ target, suffix, duration = 1800 }: { target: number; suffix: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const isFloat = target % 1 !== 0;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = target * ease;
            el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, duration]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function ImpactMetrics() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    };

    init();
  }, []);

  return (
    <section className={styles.section} id="impact">
      <div className={styles.bg} />

      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className="label">Real-world impact</span>
          <h2 className={`display-md ${styles.headline}`}>
            Outcomes that
            <br />redefine field economics.
          </h2>
          <p className={`body-lg ${styles.sub}`}>
            Measured in real deployments. Not simulations.
          </p>
        </div>

        <div className={styles.metrics}>
          {metrics.map((m, i) => (
            <div
              key={m.label}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`glass-card ${styles.metric}`}
            >
              <div className={styles.metricValue}>
                <CountUp target={m.value} suffix={m.suffix} />
              </div>
              <div className={styles.metricLabel}>{m.label}</div>
              <div className={styles.metricSub}>{m.sub}</div>
              <div className={styles.metricLine} />
            </div>
          ))}
        </div>

        {/* Trust note */}
        <div className={styles.trust}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L10.3 5.7L15.5 6.5L11.8 10.1L12.7 15.3L8 12.8L3.3 15.3L4.2 10.1L0.5 6.5L5.7 5.7L8 1Z"
              stroke="var(--accent)" strokeWidth="1.2" strokeLinejoin="round"/>
          </svg>
          <span className={styles.trustText}>
            Data gathered from customer deployments across Southeast Asia and Australia, 2023–2025.
          </span>
        </div>
      </div>
    </section>
  );
}
