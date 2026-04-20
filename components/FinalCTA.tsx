'use client';

import s from './FinalCTA.module.css';

const footerLinks = {
  Product: ['Mowack Lite', 'Mowack Pro', 'Platform', 'Pricing'],
  Company: ['About', 'Careers', 'Press', 'Contact'],
  Resources: ['Documentation', 'Spec Sheets', 'Case Studies', 'Support'],
};

export default function FinalCTA() {
  return (
    <>
      {/* CTA */}
      <section className={s.cta} id="cta" aria-label="Call to action">
        <div className={`wrap ${s.ctaInner}`}>
          <p className="t-label">Get Started</p>
          <h2 className={`t-display ${s.ctaHeadline}`}>
            Modernise your<br />field operations.
          </h2>
          <p className={`t-body ${s.ctaSub}`}>
            Whether you manage 30 acres or 3,000, Neuralzome scales with your operation.
            Talk to our field team and find the right deployment.
          </p>
          <div className={s.ctaActions}>
            <a href="mailto:hello@neuralzome.com" className={`btn-primary ${s.bigBtn}`}>
              Book a Demo
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="mailto:team@neuralzome.com" className={`btn-ghost ${s.bigBtn}`}>
              Talk to the Team
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={s.footer} aria-label="Footer">
        <div className={`wrap ${s.footerInner}`}>
          {/* Brand */}
          <div className={s.brand}>
            <div className={s.brandLogo}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 4v6l4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>Neuralzome</span>
            </div>
            <p className={`t-body ${s.brandTagline}`}>
              Autonomous field intelligence for demanding agricultural terrain.
            </p>
          </div>

          {/* Navigation columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className={s.col}>
              <span className={`t-caption ${s.colHead}`}>{group}</span>
              <ul className={s.colLinks} role="list">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className={s.colLink}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={`wrap ${s.bar}`}>
          <span className={s.copy}>
            © {new Date().getFullYear()} Neuralzome Technologies. All rights reserved.
          </span>
          <div className={s.barLinks}>
            <a href="#" className={s.barLink}>Privacy</a>
            <a href="#" className={s.barLink}>Terms</a>
          </div>
        </div>
      </footer>
    </>
  );
}
