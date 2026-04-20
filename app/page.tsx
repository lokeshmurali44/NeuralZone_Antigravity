'use client';

import { useEffect } from 'react';
import Nav          from '@/components/Nav';
import HeroSection  from '@/components/HeroSection';
import ProductReveal from '@/components/ProductReveal';
import TerrainSection from '@/components/TerrainSection';
import MowackSection from '@/components/MowackSection';
import MissionControl from '@/components/MissionControl';
import UseCases      from '@/components/UseCases';
import ImpactSection from '@/components/ImpactSection';
import FinalCTA      from '@/components/FinalCTA';

// ─── Product data ────────────────────────────────────────────

const liteImages = [
  { src: '/lite-front.png', alt: 'Mowack Lite front view', view: 'Front View' },
  { src: '/lite-side.png',  alt: 'Mowack Lite side view',  view: 'Side Profile' },
  { src: '/lite-top.png',   alt: 'Mowack Lite top view',   view: 'Aerial View' },
  { src: '/lite-rear.png',  alt: 'Mowack Lite rear view',  view: 'Rear Engineering' },
];

const proImages = [
  { src: '/pro-front.png', alt: 'Mowack Lite Pro front view', view: 'Front View' },
  { src: '/pro-side.png',  alt: 'Mowack Lite Pro side view',  view: 'Side Profile' },
  { src: '/pro-top.png',   alt: 'Mowack Lite Pro top view',   view: 'Aerial View' },
  { src: '/pro-rear.png',  alt: 'Mowack Lite Pro rear view',  view: 'Rear Engineering' },
];

const liteStats = [
  { value: '1.2', unit: 'm', label: 'Min. Row Width' },
  { value: '38',  unit: '°', label: 'Max Slope' },
  { value: '6',   unit: 'hr', label: 'Runtime' },
];

const proStats = [
  { value: '15',  unit: 'hp', label: 'Engine Output' },
  { value: '42',  unit: '°', label: 'Max Slope' },
  { value: '8',   unit: 'hr', label: 'Field Runtime' },
];

const liteCaps = [
  'Compact 1.2m operating width for tight vineyard rows',
  'Autonomous boundary learning and path replay',
  'IP67 LiDAR and camera sensor suite',
  'Weed detection and selective treatment mode',
  'Sub-200ms remote teleoperation over LTE',
];

const proCaps = [
  'Dense brush and multi-stem vegetation clearing',
  'Slope-stable tracked chassis with active compensation',
  'IP67-rated all-weather sensor array',
  'Modular cutting head for blade or flail operation',
  'Autonomous mission replay and boundary learning',
];

// ─── Page ────────────────────────────────────────────────────

export default function Home() {
  // Smooth scroll with Lenis
  useEffect(() => {
    const init = async () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    };
    init();
  }, []);

  return (
    <main>
      <Nav />
      <HeroSection />

      <ProductReveal />

      <TerrainSection />

      <MowackSection
        id="mowack-lite"
        variant="lite"
        label="Mowack Lite · Precision Autonomy"
        name="Mowack Lite"
        tagline="Compact. Agile. Precision-first."
        description="The Mowack Lite is engineered for tight operating environments where conventional machinery simply cannot fit. It navigates vine rows, orchard corridors, and steep headlands with millimetre-level GPS precision."
        stats={liteStats}
        capabilities={liteCaps}
        images={liteImages}
      />

      <MowackSection
        id="mowack-pro"
        variant="pro"
        label="Mowack Lite Pro · Heavy Clearance"
        name="Mowack Lite Pro"
        tagline="Bold. Powerful. Built for any condition."
        description="The Mowack Lite Pro is Neuralzome's flagship machine. Engineered for heavy brush, steep grades, and extended field operations, it delivers sustained performance where no other autonomous machine has operated before."
        stats={proStats}
        capabilities={proCaps}
        images={proImages}
      />

      <MissionControl />
      <UseCases />
      <ImpactSection />
      <FinalCTA />
    </main>
  );
}
