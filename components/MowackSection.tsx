'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import s from './MowackSection.module.css';

interface Stat { value: string; unit?: string; label: string }

interface MowackSectionProps {
  id: string;
  variant: 'lite' | 'pro';
  label: string;
  name: string;
  tagline: string;
  description: string;
  stats: Stat[];
  capabilities: string[];
  images: { src: string; alt: string; view: string }[];
}

export default function MowackSection({
  id, variant, label, name, tagline, description,
  stats, capabilities, images,
}: MowackSectionProps) {
  const sectionRef  = useRef<HTMLElement>(null);
  const imgRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const activeImg   = useRef(0);
  const contentRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      const { gsap }         = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      if (!section) return;

      // Content fade-in
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Image scroll cycling (if multiple images)
      if (images.length > 1) {
        if (imgRefs.current[0]) gsap.set(imgRefs.current[0], { opacity: 1 });

        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          pin: section.querySelector(`.${s.visual}`),
          pinSpacing: false,
          onUpdate: (self) => {
            const idx = Math.min(
              images.length - 1,
              Math.floor(self.progress * images.length)
            );
            if (idx !== activeImg.current) {
              if (imgRefs.current[activeImg.current]) {
                gsap.to(imgRefs.current[activeImg.current], { opacity: 0, duration: 0.45, ease: 'power2.inOut' });
              }
              if (imgRefs.current[idx]) {
                gsap.to(imgRefs.current[idx], { opacity: 1, duration: 0.45, ease: 'power2.inOut' });
              }
              activeImg.current = idx;
            }
          },
        });
      }
    };
    init();
  }, [images]);

  const isPro = variant === 'pro';

  return (
    <section
      ref={sectionRef}
      className={`${s.section} ${isPro ? s.pro : s.lite}`}
      id={id}
      style={{ minHeight: images.length > 1 ? `${(images.length + 1) * 80}vh` : 'auto' }}
    >
      <div className={`wrap ${s.inner}`}>
        {/* Info side */}
        <div
          ref={contentRef}
          className={`${s.info} ${isPro ? s.infoRight : ''}`}
          style={{ opacity: 0 }}
        >
          <div className={s.infoWrap}>
            <p className="t-label">{label}</p>
            <h2 className={`t-display ${s.name}`}>{name}</h2>
            <p className={`t-title ${isPro ? s.taglinePro : s.tagline}`}>{tagline}</p>
            <p className={`t-body ${s.desc}`}>{description}</p>

            {/* Stats */}
            <div className={s.stats}>
              {stats.map((st) => (
                <div key={st.label} className="stat-block">
                  <div className="stat-block__value">
                    {st.value}
                    {st.unit && <span className="stat-block__unit">{st.unit}</span>}
                  </div>
                  <div className="stat-block__label">{st.label}</div>
                </div>
              ))}
            </div>

            {/* Capabilities */}
            <ul className={s.caps} aria-label={`${name} capabilities`}>
              {capabilities.map((c) => (
                <li key={c} className={s.cap}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path d="M2 7l3.5 3.5L12 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {c}
                </li>
              ))}
            </ul>

            <div className={s.actions}>
              <a href="#cta" className="btn-primary">Request a Demo →</a>
              <a href="#" className="btn-ghost">Spec Sheet</a>
            </div>
          </div>
        </div>

        {/* Visual side */}
        <div className={`${s.visual} ${isPro ? s.visualLeft : ''}`}>
          <div className={s.imgStage}>
            {images.map((img, i) => (
              <div
                key={img.src}
                ref={(el) => { imgRefs.current[i] = el; }}
                className={s.frame}
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={640}
                  height={500}
                  quality={85}
                  className={s.img}
                />
                {/* View badge */}
                <span className={`t-caption ${s.viewBadge}`}>{img.view}</span>
              </div>
            ))}
            {/* Ambient glow */}
            <div className={`${s.glow} ${isPro ? s.glowPro : s.glowLite}`} aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
