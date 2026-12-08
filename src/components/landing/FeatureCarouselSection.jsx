import { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  ArrowRightLeft,
  CreditCard,
  Droplet,
  Activity,
  MailCheck,
  Pause,
  Play,
} from 'lucide-react';
import { gsap } from '../../utils/gsapConfig';

const APP_FEATURES = [
  {
    id: 'double-entry',
    tag: 'Accounting Core',
    title: 'Double-Entry Ledger',
    description:
      'Every account balance is computed in real time by aggregating immutable credit and debit entries—eliminating balance drift.',
    metric: '100% Immutable',
    tone: 'emerald',
    icon: ShieldCheck,
  },
  {
    id: 'acid-transfers',
    tag: 'Atomic Settlement',
    title: 'ACID Session Transfers',
    description:
      'Debit and credit legs commit together inside a single MongoDB transaction session, automatically rolling back on failure.',
    metric: 'All-or-Nothing',
    tone: 'blue',
    icon: ArrowRightLeft,
  },
  {
    id: 'virtual-cards',
    tag: 'Multi-Currency',
    title: 'Custom Virtual Cards',
    description:
      'Issue Debit or Credit vaults in INR, USD, EUR, GBP, or JPY with custom bank branding, color themes, and one-click ID copy.',
    metric: '5 Currencies',
    tone: 'dark',
    icon: CreditCard,
  },
  {
    id: 'test-faucet',
    tag: 'Instant Liquidity',
    title: 'System Test Faucet',
    description:
      'Inject mock funds from the central system bank reservoir directly into any active vault to test transfers in seconds.',
    metric: 'Up to 100K / Mint',
    tone: 'emerald',
    icon: Droplet,
  },
  {
    id: 'audit-feed',
    tag: 'Observability',
    title: 'Live Audit Timeline',
    description:
      'Filter incoming deposits, outgoing transfers, and self-transfers with instant settlement status and counterparty metadata.',
    metric: 'Real-Time Feed',
    tone: 'blue',
    icon: Activity,
  },
  {
    id: 'idempotency-mail',
    tag: 'Reliability',
    title: 'Idempotency & Email Receipts',
    description:
      'Unique request keys block duplicate debits on retries while automated Nodemailer receipts confirm every completed transfer.',
    metric: '0 Duplicate Debits',
    tone: 'dark',
    icon: MailCheck,
  },
];

export function FeatureCarouselSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const loopTweenRef = useRef(null);

  // Entrance reveal on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.carousel-shell-anim', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.carousel-shell-anim',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Seamless infinite horizontal glide using GSAP
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!trackRef.current) return;
      loopTweenRef.current = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 34,
        ease: 'none',
        repeat: -1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth inertia pause / resume when hovered or toggled
  useEffect(() => {
    const tween = loopTweenRef.current;
    if (!tween) return;

    const shouldPause = isPaused || isHovered;
    gsap.to(tween, {
      timeScale: shouldPause ? 0 : 1,
      duration: shouldPause ? 0.45 : 0.6,
      ease: shouldPause ? 'power2.out' : 'power2.inOut',
    });
  }, [isPaused, isHovered]);

  const duplicatedFeatures = [...APP_FEATURES, ...APP_FEATURES];

  return (
    <section ref={sectionRef} className="section-block" style={{ paddingBottom: '28px' }}>
      <div className="container">
        <div className="carousel-shell carousel-shell-anim">
          <div className="carousel-header">
            <div>
              <span className="section-kicker" style={{ color: '#9333ea' }}>Platform Capabilities</span>
              <h2 className="section-h2" style={{ marginBottom: '6px' }}>
                Everything built into Ledger Vault
              </h2>
              <p className="section-lead" style={{ fontSize: '15px' }}>
                Hover any card to pause and inspect the banking, ledger, and audit capabilities included in your workspace.
              </p>
            </div>

            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-toggle-pill"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume feature stream' : 'Pause feature stream'}
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
                <span>{isPaused ? 'Paused' : 'Live Stream'}</span>
              </button>
            </div>
          </div>

          <div
            className="marquee-viewport"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div ref={trackRef} className="marquee-track">
              {duplicatedFeatures.map((feature, idx) => {
                const Icon = feature.icon;
                const displayIndex = (idx % APP_FEATURES.length) + 1;
                return (
                  <article
                    key={`${feature.id}-${idx}`}
                    className="feature-slide-card marquee-card"
                    aria-hidden={idx >= APP_FEATURES.length}
                  >
                    <div className="feature-slide-top">
                      <span className={`bento-icon bento-icon-${feature.tone}`} style={{ marginBottom: 0 }}>
                        <Icon size={18} />
                      </span>
                      <span className="feature-slide-tag">{feature.tag}</span>
                    </div>

                    <div>
                      <h3 className="feature-slide-title">{feature.title}</h3>
                      <p className="feature-slide-desc">{feature.description}</p>
                    </div>

                    <div className="feature-slide-footer">
                      <span className="feature-slide-metric">{feature.metric}</span>
                      <span className="feature-slide-index">
                        0{displayIndex} / 0{APP_FEATURES.length}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
