import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Shield, ArrowRightLeft, Fingerprint, MailCheck } from 'lucide-react';
import { Link } from '../../router/Router';
import { gsap } from '../../utils/gsapConfig';

const CORE_CARDS = [
  {
    id: 'double-entry',
    tag: 'Ledger Core',
    meta: 'Zero Drift',
    title: 'Derived Balances via Double-Entry Aggregation',
    description:
      'Balances are computed dynamically from immutable credit and debit registers—never stored as mutable columns, ensuring zero reconciliation drift.',
    footerLabel: 'Immutable Engine',
    to: '/architecture',
    icon: Shield,
    bannerVariant: 'nodes',
  },
  {
    id: 'atomic-sessions',
    tag: 'ACID Sessions',
    meta: '2-Phase Lock',
    title: 'Atomic MongoDB Multi-Document Transfers',
    description:
      'Transaction creation, debit leg, credit leg, and completion commit together inside a single MongoDB session or roll back cleanly on failure.',
    footerLabel: 'Session Guard',
    to: '/architecture',
    icon: ArrowRightLeft,
    bannerVariant: 'circuit',
  },
  {
    id: 'idempotency',
    tag: 'Deduplication',
    meta: 'Unique Key',
    title: 'Idempotency Key Retry Protection',
    description:
      'Every transfer and faucet request carries a unique idempotency key so unstable network retries never produce duplicate debits.',
    footerLabel: 'Replay Shield',
    to: '/security',
    icon: Fingerprint,
    bannerVariant: 'shield',
  },
  {
    id: 'jwt-alerts',
    tag: 'Auth & Alerts',
    meta: '72h TTL Blacklist',
    title: 'JWT Session Revocation & Email Receipts',
    description:
      'Cookie and Bearer JWT authentication paired with instant logout token blacklisting and automated Nodemailer transaction receipts.',
    footerLabel: 'Security Layer',
    to: '/security',
    icon: MailCheck,
    bannerVariant: 'wave',
  },
];

const LAYER_TARGETS = [
  { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, zIndex: 40 },
  { x: 26, y: 4, rotation: 0, scale: 0.945, opacity: 0.94, zIndex: 30 },
  { x: 52, y: 8, rotation: 0, scale: 0.89, opacity: 0.82, zIndex: 20 },
  { x: 78, y: 12, rotation: 0, scale: 0.835, opacity: 0.65, zIndex: 10 },
];

const SPREAD_TARGETS = [
  { x: -92, y: 14, rotation: -7, scale: 0.88, opacity: 1, zIndex: 20 },
  { x: -24, y: -4, rotation: -2.5, scale: 0.91, opacity: 1, zIndex: 30 },
  { x: 46, y: 0, rotation: 2.5, scale: 0.91, opacity: 1, zIndex: 35 },
  { x: 116, y: 16, rotation: 7, scale: 0.88, opacity: 1, zIndex: 25 },
];

function CardTopBanner({ variant, gradientId }) {
  return (
    <div className="deck-card-banner">
      <svg viewBox="0 0 360 156" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${gradientId}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id={`${gradientId}-glow`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#f9a8d4" />
          </linearGradient>
        </defs>

        <rect width="360" height="156" fill={`url(#${gradientId}-bg)`} />
        <circle cx="300" cy="28" r="70" fill="#f472b6" opacity="0.24" />
        <circle cx="62" cy="128" r="64" fill="#38bdf8" opacity="0.24" />
        <path
          d="M0 39 H360 M0 78 H360 M0 117 H360 M72 0 V156 M144 0 V156 M216 0 V156 M288 0 V156"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
        />

        {variant === 'nodes' && (
          <g>
            <path d="M68 98 L142 60 L218 86 L292 48" fill="none" stroke={`url(#${gradientId}-glow)`} strokeWidth="2.8" />
            <rect x="48" y="80" width="40" height="36" rx="9" fill="rgba(255,255,255,0.16)" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="122" y="42" width="40" height="36" rx="9" fill="rgba(255,255,255,0.2)" stroke="#f9a8d4" strokeWidth="1.5" />
            <rect x="198" y="68" width="40" height="36" rx="9" fill="rgba(255,255,255,0.16)" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="272" y="30" width="40" height="36" rx="9" fill="rgba(255,255,255,0.22)" stroke="#fbcfe8" strokeWidth="1.5" />
          </g>
        )}

        {variant === 'circuit' && (
          <g>
            <rect x="74" y="44" width="72" height="68" rx="14" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" strokeWidth="1.6" />
            <rect x="214" y="44" width="72" height="68" rx="14" fill="rgba(244,114,182,0.18)" stroke="#f9a8d4" strokeWidth="1.6" />
            <path d="M146 68 H214 M146 88 H214" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="2.2" strokeDasharray="6 4" />
            <circle cx="180" cy="78" r="16" fill="rgba(255,255,255,0.22)" stroke="#ffffff" strokeWidth="1.6" />
          </g>
        )}

        {variant === 'shield' && (
          <g>
            <circle cx="180" cy="78" r="48" fill="none" stroke="#7dd3fc" strokeOpacity="0.48" strokeWidth="1.6" strokeDasharray="6 5" />
            <circle cx="180" cy="78" r="32" fill="rgba(244,114,182,0.24)" stroke="#f9a8d4" strokeWidth="1.6" />
            <path d="M180 52 L200 61 V78 C200 92 190 101 180 106 C170 101 160 92 160 78 V61 Z" fill="rgba(255,255,255,0.26)" stroke="#ffffff" strokeWidth="1.6" />
            <path d="M58 78 H126 M234 78 H302" stroke={`url(#${gradientId}-glow)`} strokeWidth="2.2" />
          </g>
        )}

        {variant === 'wave' && (
          <g>
            <path
              d="M20 106 C 88 36, 146 130, 208 62 C 254 14, 298 98, 340 48"
              fill="none"
              stroke={`url(#${gradientId}-glow)`}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="96" cy="74" r="8" fill="#7dd3fc" />
            <circle cx="208" cy="62" r="8" fill="#ffffff" />
            <circle cx="294" cy="68" r="8" fill="#f9a8d4" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function BentoFeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDeckHovered, setIsDeckHovered] = useState(false);
  const [hoveredCardIdx, setHoveredCardIdx] = useState(null);

  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const activeRef = useRef(0);
  const isAnimatingRef = useRef(false);

  const total = CORE_CARDS.length;

  // Scroll reveal + initial stacked positions
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bento-header-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.bento-header-anim',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.deck-stage-anim', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.deck-stage-anim',
          start: 'top 84%',
          once: true,
        },
      });

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const target = LAYER_TARGETS[idx];
        gsap.set(el, {
          x: target.x,
          y: target.y,
          rotation: target.rotation,
          scale: target.scale,
          opacity: target.opacity,
          zIndex: target.zIndex,
          force3D: true,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Spread cards smoothly on hover; smoothly glide back into layered stack on leave
  useEffect(() => {
    const ctx = gsap.context(() => {
      const currentActive = activeRef.current;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const pos = (idx - currentActive + total) % total;

        if (isDeckHovered) {
          const spread = SPREAD_TARGETS[pos];
          const isFocusCard = hoveredCardIdx === idx;
          gsap.set(el, { zIndex: isFocusCard ? 80 : spread.zIndex });
          gsap.to(el, {
            x: spread.x,
            y: isFocusCard ? -18 : spread.y,
            rotation: isFocusCard ? 0 : spread.rotation,
            scale: isFocusCard ? 0.99 : spread.scale,
            opacity: 1,
            duration: 0.52,
            ease: 'power3.out',
            force3D: true,
            overwrite: 'auto',
          });
        } else {
          const stack = LAYER_TARGETS[pos];
          gsap.set(el, { zIndex: stack.zIndex });
          gsap.to(el, {
            x: stack.x,
            y: stack.y,
            rotation: stack.rotation,
            scale: stack.scale,
            opacity: stack.opacity,
            duration: 0.65,
            ease: 'power3.inOut',
            force3D: true,
            overwrite: 'auto',
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDeckHovered, hoveredCardIdx, total]);

  const cycleTo = useCallback(
    (direction = 'next') => {
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;

      const currentIdx = activeRef.current;
      const nextIdx =
        direction === 'next' ? (currentIdx + 1) % total : (currentIdx - 1 + total) % total;

      activeRef.current = nextIdx;
      setActiveIndex(nextIdx);

      const outgoingIdx = direction === 'next' ? currentIdx : nextIdx;
      const outgoingEl = cardRefs.current[outgoingIdx];

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });

      if (direction === 'next' && outgoingEl) {
        // Step 1: Front card glides smoothly left along an upward arc to clear the deck
        tl.to(outgoingEl, {
          x: -148,
          y: -12,
          rotation: -5,
          scale: 0.95,
          opacity: 0.92,
          duration: 0.36,
          ease: 'sine.inOut',
          force3D: true,
        });

        // Remaining cards step forward smoothly in parallel
        cardRefs.current.forEach((el, idx) => {
          if (!el || idx === outgoingIdx) return;
          const pos = (idx - nextIdx + total) % total;
          const target = LAYER_TARGETS[pos];
          tl.set(el, { zIndex: target.zIndex }, 0.16).to(
            el,
            {
              x: target.x,
              y: target.y,
              scale: target.scale,
              opacity: target.opacity,
              rotation: 0,
              duration: 0.58,
              ease: 'power2.inOut',
              force3D: true,
            },
            0.12
          );
        });

        // Step 2: Outgoing card tucks cleanly behind and glides into the back slot
        const backTarget = LAYER_TARGETS[total - 1];
        tl.set(outgoingEl, { zIndex: backTarget.zIndex }, 0.36).to(
          outgoingEl,
          {
            x: backTarget.x,
            y: backTarget.y,
            scale: backTarget.scale,
            opacity: backTarget.opacity,
            rotation: 0,
            duration: 0.54,
            ease: 'power2.out',
            force3D: true,
          },
          0.36
        );
      } else if (outgoingEl) {
        // Reverse: back card sweeps left smoothly from behind and settles in front
        const frontTarget = LAYER_TARGETS[0];
        tl.to(outgoingEl, {
          x: -148,
          y: -12,
          rotation: -5,
          scale: 0.95,
          opacity: 0.92,
          duration: 0.34,
          ease: 'sine.inOut',
          force3D: true,
        })
          .set(outgoingEl, { zIndex: frontTarget.zIndex })
          .to(outgoingEl, {
            x: frontTarget.x,
            y: frontTarget.y,
            scale: frontTarget.scale,
            opacity: frontTarget.opacity,
            rotation: 0,
            duration: 0.54,
            ease: 'power2.out',
            force3D: true,
          });

        cardRefs.current.forEach((el, idx) => {
          if (!el || idx === outgoingIdx) return;
          const pos = (idx - nextIdx + total) % total;
          const target = LAYER_TARGETS[pos];
          tl.set(el, { zIndex: target.zIndex }, 0.16).to(
            el,
            {
              x: target.x,
              y: target.y,
              scale: target.scale,
              opacity: target.opacity,
              rotation: 0,
              duration: 0.56,
              ease: 'power2.inOut',
              force3D: true,
            },
            0.14
          );
        });
      }
    },
    [total]
  );

  // Auto-advance layer by layer ONLY when not hovered
  useEffect(() => {
    if (isDeckHovered) return undefined;
    const timer = setInterval(() => {
      cycleTo('next');
    }, 3800);
    return () => clearInterval(timer);
  }, [isDeckHovered, cycleTo]);

  const displayedIndex = isDeckHovered && hoveredCardIdx !== null ? hoveredCardIdx : activeIndex;

  return (
    <section ref={sectionRef} className="section-block">
      <div className="container">
        <div className="section-header-center bento-header-anim">
          <span className="section-kicker" style={{ color: '#9333ea' }}>
            Core Architecture
          </span>
          <h2 className="section-h2">Engineered like a real core banking ledger</h2>
          <p className="section-lead">
            Every feature visible in the Ledger Vault console is backed by strict database invariants—no mutable balance columns or unchecked transfers.
          </p>
        </div>

        <div className="deck-stage-shell deck-stage-anim">
          <div className="deck-layout-grid">
            <div className="deck-info-column">
              <div className="deck-counter-pill">
                <span>0{displayedIndex + 1} / 0{total}</span>
                <span>•</span>
                <span>{CORE_CARDS[displayedIndex].tag}</span>
              </div>

              <h3 className="deck-side-heading">Four core guarantees behind every transaction</h3>
              <p className="deck-side-copy">
                Every transfer is backed by strict database invariants. Hover the deck to fan all four cards open and inspect each safeguard up close.
              </p>

              <div className="deck-step-pills">
                {CORE_CARDS.map((card, idx) => (
                  <div
                    key={card.id}
                    className={`deck-step-indicator ${displayedIndex === idx ? 'active' : ''}`}
                  >
                    <span className="deck-step-dot" />
                    <span>{card.tag}</span>
                  </div>
                ))}
              </div>

              <div className="deck-nav-buttons">
                <button
                  type="button"
                  className="deck-circle-btn"
                  onClick={() => cycleTo('prev')}
                  aria-label="Previous card"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="deck-circle-btn"
                  onClick={() => cycleTo('next')}
                  aria-label="Next card"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div
              className="deck-stack-zone"
              onMouseEnter={() => setIsDeckHovered(true)}
              onMouseLeave={() => {
                setIsDeckHovered(false);
                setHoveredCardIdx(null);
              }}
            >
              <div className="deck-cards-stack">
                {CORE_CARDS.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <article
                      key={card.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className="deck-layered-card"
                      onMouseEnter={() => setHoveredCardIdx(idx)}
                      onClick={() => {
                        activeRef.current = idx;
                        setActiveIndex(idx);
                      }}
                    >
                      <CardTopBanner variant={card.bannerVariant} gradientId={`deck-${card.id}`} />

                      <div className="deck-card-body">
                        <div className="core-card-meta-row">
                          <span className="core-card-pill">{card.tag}</span>
                          <span className="core-card-meta-text">{card.meta}</span>
                        </div>

                        <h4 className="deck-card-title">{card.title}</h4>
                        <p className="deck-card-desc">{card.description}</p>
                      </div>

                      <div className="core-card-footer">
                        <div className="core-card-author">
                          <span className="core-card-avatar">
                            <Icon size={14} />
                          </span>
                          <span>{card.footerLabel}</span>
                        </div>

                        <Link
                          to={card.to}
                          className="core-card-action-btn"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Explore ${card.title}`}
                        >
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                className="deck-floating-next-btn"
                onClick={() => cycleTo('next')}
                aria-label="Next layer card"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
