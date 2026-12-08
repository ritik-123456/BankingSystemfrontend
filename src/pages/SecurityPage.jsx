import { useEffect, useRef } from 'react';
import { KeyRound, ShieldAlert, Lock, Mail, ArrowRight } from 'lucide-react';
import { Link } from '../router/Router';
import { gsap } from '../utils/gsapConfig';

export function SecurityPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sec-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.sec-card-anim', {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.subpage-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef}>
      <section className="subpage-hero">
        <div className="container">
          <span className="section-kicker sec-hero-anim">Security &amp; Controls</span>
          <h1 className="hero-title sec-hero-anim" style={{ fontSize: 'clamp(32px, 4vw, 46px)', maxWidth: '720px' }}>
            Defense-in-depth from auth tokens to ledger hooks
          </h1>
          <p className="hero-subtitle sec-hero-anim" style={{ marginBottom: 0 }}>
            Every API endpoint and persistence layer enforces cryptographic verification, session revocation, and strict transaction guards.
          </p>
        </div>
      </section>

      <section className="container">
        <div className="subpage-grid">
          <div className="bento-card sec-card-anim">
            <div>
              <div className="bento-icon bento-icon-blue">
                <KeyRound size={20} />
              </div>
              <h2 className="bento-title">JWT Auth + Cookie &amp; Bearer Support</h2>
              <p className="bento-desc">
                <code>authMiddleware</code> validates signed 3-day JWTs extracted from either HTTP cookies or <code>Authorization: Bearer</code> headers, attaching the authenticated user context to every protected route.
              </p>
            </div>
          </div>

          <div className="bento-card sec-card-anim">
            <div>
              <div className="bento-icon bento-icon-emerald">
                <ShieldAlert size={20} />
              </div>
              <h2 className="bento-title">MongoDB TTL Token Blacklist</h2>
              <p className="bento-desc">
                Logging out persists the active token into <code>tokenBlackList</code> with a 3-day TTL index (<code>expireAfterSeconds: 259200</code>), immediately blocking replay of revoked tokens before automatic cleanup.
              </p>
            </div>
          </div>

          <div className="bento-card sec-card-anim">
            <div>
              <div className="bento-icon bento-icon-dark">
                <Lock size={20} />
              </div>
              <h2 className="bento-title">Bcrypt Hashing &amp; Field Projection</h2>
              <p className="bento-desc">
                Passwords are salted and hashed with <code>bcryptjs</code> (cost factor 10) via a pre-save hook, and excluded from default queries with <code>select: false</code> alongside <code>systemUser</code> flags.
              </p>
            </div>
          </div>

          <div className="bento-card sec-card-anim">
            <div>
              <div className="bento-icon bento-icon-emerald">
                <Mail size={20} />
              </div>
              <h2 className="bento-title">Automated Audit Emails</h2>
              <p className="bento-desc">
                Nodemailer sends HTML registration and debit confirmation emails via Gmail OAuth2—automatically falling back to console simulation when SMTP credentials are absent.
              </p>
            </div>
          </div>
        </div>

        <div className="cta-banner" style={{ marginBottom: '72px' }}>
          <h2>Experience the security controls in action</h2>
          <p>Sign in or create a new vault account to explore the live console.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-emerald btn-lg">
              <span>Create Account</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              <span>Sign In</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
