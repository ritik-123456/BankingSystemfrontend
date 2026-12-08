import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Layers } from 'lucide-react';
import { Link } from '../../router/Router';
import { useAuth } from '../../hooks/useAuth';
import { gsap } from '../../utils/gsapConfig';
import { InteractiveLedgerGraphic } from './InteractiveLedgerGraphic';

export function HeroSection() {
  const { isAuthenticated } = useAuth();
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        clearProps: 'transform,opacity',
      }).from(
        '.hero-graphic-anim',
        {
          y: 34,
          scale: 0.97,
          opacity: 0,
          duration: 0.85,
          clearProps: 'transform,opacity',
        },
        '-=0.5'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero-section">
      <div className="container hero-content-layer">
        <div className="hero-grid">
          <div>
            <h1 className="hero-title hero-anim">
              Financial infrastructure built for{' '}
              <span className="hero-title-accent">zero-drift ledgers.</span>
            </h1>

            <p className="hero-subtitle hero-anim">
              Issue multi-currency virtual vaults, settle funds inside atomic MongoDB ACID sessions, and audit every immutable debit and credit entry in real time.
            </p>

            <div className="hero-cta-row hero-anim">
              <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn btn-dark btn-lg">
                <span>{isAuthenticated ? 'Open Console' : 'Open Free Account'}</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/architecture" className="btn btn-secondary btn-lg">
                <span>Explore Architecture</span>
              </Link>
            </div>

            <div className="hero-proof-strip hero-anim">
              <div className="hero-proof-item">
                <CheckCircle2 size={16} />
                <span>Immutable Ledger Entries</span>
              </div>
              <div className="hero-proof-item">
                <ShieldCheck size={16} />
                <span>Idempotent Transfers</span>
              </div>
              <div className="hero-proof-item">
                <Layers size={16} />
                <span>Aggregation Balances</span>
              </div>
            </div>
          </div>

          <div className="hero-graphic-anim">
            <InteractiveLedgerGraphic />
          </div>
        </div>
      </div>
    </section>
  );
}
