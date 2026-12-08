import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router/Router';
import { useAuth } from '../../hooks/useAuth';
import { gsap } from '../../utils/gsapConfig';

export function CTASection() {
  const { isAuthenticated } = useAuth();
  const bannerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-banner-anim', {
        y: 28,
        scale: 0.985,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.cta-banner-anim',
          start: 'top 85%',
          once: true,
        },
      });
    }, bannerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={bannerRef} className="section-block" style={{ paddingTop: '12px', paddingBottom: '80px' }}>
      <div className="container">
        <div className="cta-banner cta-banner-anim">
          <h2>Ready to test an immutable banking ledger?</h2>
          <p>
            Create a profile, issue custom multi-currency virtual cards, mint test liquidity from the system faucet, and trace every ledger entry live.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn btn-dark btn-lg">
              <span>{isAuthenticated ? 'Go to Console' : 'Launch Your Vault'}</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/security" className="btn btn-secondary btn-lg">
              <span>Read Security Model</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
