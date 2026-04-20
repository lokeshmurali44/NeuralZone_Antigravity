'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import s from './HeroSection.module.css';

export default function HeroSection() {
  const robotRef = useRef<HTMLDivElement>(null);
  const textRef  = useRef<HTMLDivElement>(null);

  // Subtle mouse parallax on robot
  useEffect(() => {
    const robot = robotRef.current;
    if (!robot) return;

    const onMove = (e: MouseEvent) => {
      const xPct = (e.clientX / window.innerWidth  - 0.5) * 12;
      const yPct = (e.clientY / window.innerHeight - 0.5) * 8;
      robot.style.transform = `translate(${xPct}px, ${yPct}px)`;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // GSAP entrance
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap');
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      ).fromTo(
        robotRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out' },
        '-=0.9'
      );
    };
    init();
  }, []);

  return (
    <section className={s.hero} id="hero" aria-label="Hero">
      {/* Ambient gradient orb */}
      <div className={s.orb} aria-hidden />

      <div className={`wrap ${s.content}`}>
        {/* Left — copy */}
        <div ref={textRef} className={s.copy}>
          <p className={`t-label ${s.eyebrow}`}>Autonomous Field Intelligence</p>
          <h1 className={`t-hero ${s.headline}`}>
            Autonomy for<br />
            Demanding<br />
            Farm Terrain.
          </h1>
          <p className={`t-body ${s.sub}`}>
            Neuralzome builds autonomous field robots designed to mow,
            clear, and operate across steep, rugged agricultural environments.
          </p>
          <div className={s.actions}>
            <a href="#cta" className="btn-primary">
              Book a Demo
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="#products" className="btn-ghost">Explore the Platform</a>
          </div>

          {/* Quick specs row */}
          <div className={s.specs}>
            <div className={s.spec}>
              <span className={s.specVal}>42°</span>
              <span className={s.specLab}>Max slope</span>
            </div>
            <div className={s.specDiv} />
            <div className={s.spec}>
              <span className={s.specVal}>8 hr</span>
              <span className={s.specLab}>Field runtime</span>
            </div>
            <div className={s.specDiv} />
            <div className={s.spec}>
              <span className={s.specVal}>IP67</span>
              <span className={s.specLab}>Weather rated</span>
            </div>
          </div>
        </div>

        {/* Right — robot */}
        <div className={s.visual}>
          <div ref={robotRef} className={s.robot}>
            <Image
              src="/lite-front.png"
              alt="Mowack Lite autonomous agricultural robot"
              width={680}
              height={540}
              priority
              quality={90}
              className={s.robotImg}
            />
            {/* Subtle ground reflection */}
            <div className={s.ground} aria-hidden />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className={s.scrollHint} aria-hidden>
        <span className="scroll-hint__line" />
        <span className="t-caption">Scroll to explore</span>
      </div>
    </section>
  );
}
