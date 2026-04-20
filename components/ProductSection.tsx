'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './ProductSection.module.css';

interface Stat {
  value: string;
  unit?: string;
  label: string;
}

interface ProductSectionProps {
  id: string;
  variant: 'pro' | 'lite';
  label: string;
  name: string;
  tagline: string;
  description: string;
  stats: Stat[];
  capabilities: string[];
  imageSrc: string;
  imageSrcAlt: string;
  imageAlt: string;
  imageAltSide: string;
}

export default function ProductSection({
  id,
  variant,
  label,
  name,
  tagline,
  description,
  stats,
  capabilities,
  imageSrc,
  imageSrcAlt,
  imageAlt,
  imageAltSide,
}: ProductSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);
  const capRefs = useRef<(HTMLLIElement | null)[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      if (!section) return;

      // Stat cards
      statRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 32, scale: 0.94 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Capability pills
      capRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, x: -16 },
          {
            opacity: 1, x: 0,
            duration: 0.5,
            delay: i * 0.07,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Image parallax
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    };

    init();
  }, []);

  const isPro = variant === 'pro';

  return (
    <section ref={sectionRef} className={`${styles.section} ${styles[variant]}`} id={id}>
      <div className={styles.bgAccent} />

      <div className={`container ${styles.container}`}>
        {/* Image side */}
        <div className={`${styles.imageCol} ${!isPro ? styles.imageRight : ''}`}>
          <div ref={imageRef} className={styles.imageWrap}>
            <div className={styles.imgGlow} />
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={680}
              height={460}
              className={styles.mainImg}
              quality={85}
            />
            {/* Floating side view thumbnail */}
            <div className={styles.sideThumb}>
              <Image
                src={imageSrcAlt}
                alt={imageAltSide}
                width={220}
                height={140}
                className={styles.thumbImg}
                quality={75}
              />
              <span className={styles.thumbLabel}>Side view</span>
            </div>
          </div>
        </div>

        {/* Info side */}
        <div className={styles.infoCol}>
          <span className="label">{label}</span>
          <h2 className={`display-lg ${styles.name}`}>{name}</h2>
          <p className={`heading-md ${styles.tagline}`}>{tagline}</p>
          <p className={`body-lg ${styles.desc}`}>{description}</p>

          {/* Stats */}
          <div className={styles.statsGrid}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                ref={(el) => { statRefs.current[i] = el; }}
                className={`glass-card ${styles.statCard}`}
              >
                <div className={styles.statValue}>
                  {s.value}
                  {s.unit && <span className={styles.statUnit}>{s.unit}</span>}
                </div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Capabilities */}
          <ul className={styles.caps} aria-label="Capabilities">
            {capabilities.map((cap, i) => (
              <li
                key={cap}
                ref={(el) => { capRefs.current[i] = el; }}
                className={styles.cap}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={styles.capCheck}>
                  <path d="M2 7l3.5 3.5L12 3.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {cap}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <a href="#final-cta" className="btn-primary">
              Request a Demo
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="#" className="btn-ghost">Download Spec Sheet</a>
          </div>
        </div>
      </div>
    </section>
  );
}
