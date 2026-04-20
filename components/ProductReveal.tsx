'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import s from './ProductReveal.module.css';

const frames = [
  {
    src: '/lite-front.png',
    alt: 'Mowack Lite front view',
    label: 'Front View',
    callouts: [
      { text: 'Autonomy Stack', pos: 'top-left' },
      { text: 'Rugged Tracks', pos: 'bottom-left' },
    ],
  },
  {
    src: '/lite-side.png',
    alt: 'Mowack Lite side view',
    label: 'Side Profile',
    callouts: [
      { text: 'Low Centre of Gravity', pos: 'bottom-left' },
      { text: 'IP67 Sensor Array', pos: 'top-right' },
    ],
  },
  {
    src: '/lite-top.png',
    alt: 'Mowack Lite top view',
    label: 'Aerial View',
    callouts: [
      { text: 'Precision Chassis Layout', pos: 'top-left' },
      { text: 'Balanced Weight Distribution', pos: 'bottom-right' },
    ],
  },
  {
    src: '/lite-rear.png',
    alt: 'Mowack Lite rear view',
    label: 'Rear Engineering',
    callouts: [
      { text: 'Protected Internals', pos: 'top-right' },
      { text: 'Tool Interface', pos: 'bottom-left' },
    ],
  },
];

export default function ProductReveal() {
  const sectionRef  = useRef<HTMLElement>(null);
  const stickyRef   = useRef<HTMLDivElement>(null);
  const imgRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const labelRef    = useRef<HTMLSpanElement>(null);
  const activeFrame = useRef(0);

  useEffect(() => {
    const init = async () => {
      const { gsap }         = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      if (!section) return;

      // Show first frame immediately
      if (imgRefs.current[0]) {
        gsap.set(imgRefs.current[0], { opacity: 1 });
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        pin: stickyRef.current,
        onUpdate: (self) => {
          const prog = self.progress;
          // Progress bar
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${prog})`;
          }

          // Frame switching
          const frameIndex = Math.min(
            frames.length - 1,
            Math.floor(prog * frames.length)
          );

          if (frameIndex !== activeFrame.current) {
            // Fade out old
            if (imgRefs.current[activeFrame.current]) {
              gsap.to(imgRefs.current[activeFrame.current], {
                opacity: 0,
                scale: 0.97,
                duration: 0.5,
                ease: 'power2.inOut',
              });
            }
            // Fade in new
            if (imgRefs.current[frameIndex]) {
              gsap.to(imgRefs.current[frameIndex], {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: 'power2.inOut',
              });
            }
            // Update label
            if (labelRef.current) {
              labelRef.current.textContent = frames[frameIndex].label;
            }
            activeFrame.current = frameIndex;
          }
        },
      });
    };

    init();
  }, []);

  return (
    <section ref={sectionRef} className={s.section} id="products" style={{ height: `${frames.length * 120}vh` }}>
      <div ref={stickyRef} className={s.sticky}>
        {/* Header */}
        <div className={`wrap ${s.header}`}>
          <p className="t-label">Engineering</p>
          <h2 className={`t-display ${s.title}`}>
            Built for terrain that<br />breaks everything else.
          </h2>
        </div>

        {/* Image stage */}
        <div className={s.stage}>
          {frames.map((f, i) => (
            <div
              key={i}
              ref={(el) => { imgRefs.current[i] = el; }}
              className={s.frame}
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <Image
                src={f.src}
                alt={f.alt}
                width={720}
                height={560}
                quality={85}
                className={s.img}
              />
              {/* Callout lines */}
              {f.callouts.map((c) => (
                <div key={c.text} className={`${s.callout} ${s[c.pos.replace('-','')]}`}>
                  <div className={s.calloutDot} />
                  <div className={s.calloutLine} />
                  <span className={`t-caption ${s.calloutText}`}>{c.text}</span>
                </div>
              ))}
            </div>
          ))}

          {/* View label */}
          <div className={s.viewLabel}>
            <div className={s.viewDot} />
            <span ref={labelRef} className="t-caption">{frames[0].label}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className={s.progressTrack}>
          <div ref={progressRef} className={s.progressBar} />
        </div>

        {/* Frame indicators */}
        <div className={s.indicators} aria-hidden>
          {frames.map((_, i) => (
            <div key={i} className={s.indicator} />
          ))}
        </div>
      </div>
    </section>
  );
}
