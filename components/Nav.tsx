'use client';

import { useEffect, useRef, useState } from 'react';
import s from './Nav.module.css';

const links = ['Products', 'Technology', 'Use Cases', 'Impact'];

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav ref={navRef} className={`${s.nav} ${scrolled ? s.scrolled : ''}`} aria-label="Main navigation">
      <div className={`wrap ${s.inner}`}>
        {/* Logo */}
        <a href="#" className={s.logo} aria-label="Neuralzome home">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M10 4v6l4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span>Neuralzome</span>
        </a>

        {/* Desktop links */}
        <ul className={s.links} role="list">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase().replace(' ', '-')}`} className={s.link}>
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#cta" className={s.cta}>
          Book a Demo
        </a>

        {/* Mobile toggle */}
        <button
          className={s.toggle}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(v => !v)}
        >
          <span className={`${s.bar} ${menuOpen ? s.barTop : ''}`} />
          <span className={`${s.bar} ${menuOpen ? s.barMid : ''}`} />
          <span className={`${s.bar} ${menuOpen ? s.barBot : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={s.mobileMenu}>
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(' ', '-')}`}
              className={s.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {l}
            </a>
          ))}
          <a href="#cta" className={`btn-primary ${s.mobileCta}`} onClick={() => setMenuOpen(false)}>
            Book a Demo
          </a>
        </div>
      )}
    </nav>
  );
}
