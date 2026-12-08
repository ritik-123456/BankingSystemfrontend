import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, Layers, MailCheck } from 'lucide-react';
import { Link } from '../../router/Router';
import { gsap } from '../../utils/gsapConfig';

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Validate Request & Accounts',
    summary: 'Confirms both sender and beneficiary vaults exist, ensures positive transfer amounts, and checks the unique request reference.',
    tag: 'Input Verification',
    highlights: ['Valid Sender Vault', 'Valid Beneficiary Vault', 'Positive Amount Check'],
    outcome: 'Request cleared for ledger routing',
  },
  {
    step: '02',
    title: 'Idempotency & Status Gate',
    summary: 'Prevents duplicate network retries from double-charging and verifies that both participating vaults are currently active.',
    tag: 'Deduplication Guard',
    highlights: ['Unique Key Lookup', 'Active Account Status', 'Zero Replay Risk'],
    outcome: 'Safe to compute balance',
  },
  {
    step: '03',
    title: 'Aggregate Ledger Balance Check',
    summary: 'Derives the sender’s live available balance directly from immutable credit and debit entries before locking funds.',
    tag: 'Zero-Drift Balance',
    highlights: ['Live Credit Sum', 'Live Debit Sum', 'Sufficient Funds Verified'],
    outcome: 'Liquidity confirmed',
  },
  {
    step: '04',
    title: 'Atomic MongoDB Session Commit',
    summary: 'Creates the pending transfer, writes paired debit and credit ledger entries, and commits everything in one atomic session.',
    tag: 'ACID Settlement',
    highlights: ['Debit Leg Recorded', 'Credit Leg Recorded', 'All-or-Nothing Commit'],
    outcome: 'Ledger permanently updated',
  },
  {
    step: '05',
    title: 'Dispatch Email Receipt',
    summary: 'Delivers an automated transaction summary showing the transferred amount, beneficiary vault, and updated remaining balance.',
    tag: 'Audit Notification',
    highlights: ['Updated Balance Snapshot', 'Beneficiary Details', 'Instant Delivery'],
    outcome: 'User notified in real time',
  },
];

export function WorkflowShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = PIPELINE_STEPS[selectedIndex];
  const sectionRef = useRef(null);
  const detailRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.workflow-anim', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.workflow-anim',
          start: 'top 84%',
          once: true,
        },
      });

      const stepEls = gsap.utils.toArray('.workflow-step-btn', sectionRef.current);
      stepEls.forEach((el, idx) => {
        gsap.set(el, {
          position: 'relative',
          y: idx === 0 ? 0 : -58 * idx,
          scale: 1 - idx * 0.025,
          opacity: idx === 0 ? 1 : Math.max(0.42, 1 - idx * 0.14),
          zIndex: 10 - idx,
          force3D: true,
        });
      });

      gsap.to(stepEls, {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform,opacity,zIndex',
        scrollTrigger: {
          trigger: '.workflow-steps-list',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        detailRef.current,
        { y: 10, opacity: 0.5 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [selectedIndex]);

  return (
    <section ref={sectionRef} className="section-block" style={{ paddingTop: '12px' }}>
      <div className="container">
        <div className="workflow-section workflow-anim">
          <div style={{ marginBottom: '36px', maxWidth: '620px' }}>
            <span className="section-kicker" style={{ color: 'var(--accent-blue)' }}>
              Execution Pipeline
            </span>
            <h2 className="section-h2" style={{ color: 'var(--ink)' }}>
              See how every transfer settles atomically
            </h2>
            <p className="section-lead" style={{ color: '#334155' }}>
              Select a stage below to explore the validation, ledger locking, and settlement guarantees behind every transaction.
            </p>
          </div>

          <div className="workflow-grid">
            <div className="workflow-steps-list">
              {PIPELINE_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  className={`workflow-step-btn ${selectedIndex === idx ? 'active' : ''}`}
                  onClick={() => setSelectedIndex(idx)}
                >
                  <span className="step-num-badge">{item.step}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.title}</div>
                  </div>
                  {selectedIndex === idx && <CheckCircle2 size={16} color="#059669" />}
                </button>
              ))}
            </div>

            <div ref={detailRef} className="workflow-detail-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    color: 'var(--accent-blue)',
                    fontWeight: 700,
                  }}
                >
                  STAGE {current.step} / 05
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    background: 'var(--accent-emerald-soft)',
                    color: 'var(--accent-emerald)',
                  }}
                >
                  {current.tag}
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: '0 0 10px', color: 'var(--ink)' }}>
                {current.title}
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--ink-secondary)', margin: '0 0 22px' }}>
                {current.summary}
              </p>

              <div
                style={{
                  display: 'grid',
                  gap: '10px',
                  padding: '16px',
                  borderRadius: '14px',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: '22px',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {current.highlights.map((item) => (
                    <span
                      key={item}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 10px',
                        borderRadius: '8px',
                        background: '#ffffff',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--ink)',
                        fontSize: '12px',
                        fontWeight: 500,
                      }}
                    >
                      <ShieldCheck size={13} color="#059669" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '12.5px',
                    color: 'var(--accent-emerald)',
                    fontWeight: 600,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    {selectedIndex === 4 ? <MailCheck size={15} /> : <Layers size={15} />}
                    <span>{current.outcome}</span>
                  </span>
                  <span style={{ color: 'var(--ink-muted)', fontSize: '11px' }}>Verified</span>
                </div>
              </div>

              <Link to="/architecture" className="btn btn-dark btn-sm">
                <span>View Full Architecture</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
