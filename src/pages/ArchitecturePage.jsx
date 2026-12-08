import { useEffect, useRef } from 'react';
import { Database, GitCommit, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from '../router/Router';
import { gsap } from '../utils/gsapConfig';
import { WorkflowShowcase } from '../components/landing/WorkflowShowcase';

export function ArchitecturePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.arch-hero-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.arch-card-anim', {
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
          <span className="section-kicker arch-hero-anim">System Architecture</span>
          <h1 className="hero-title arch-hero-anim" style={{ fontSize: 'clamp(32px, 4vw, 46px)', maxWidth: '720px' }}>
            Built around an append-only double-entry ledger
          </h1>
          <p className="hero-subtitle arch-hero-anim" style={{ marginBottom: 0 }}>
            Instead of storing mutable account balances, Ledger Vault records paired DEBIT and CREDIT entries inside MongoDB ACID transactions and derives balances via aggregation.
          </p>
        </div>
      </section>

      <section className="container">
        <div className="subpage-grid">
          <div className="bento-card arch-card-anim">
            <div>
              <div className="bento-icon bento-icon-emerald">
                <Database size={20} />
              </div>
              <h2 className="bento-title">1. Ledger Collection (Immutable)</h2>
              <p className="bento-desc">
                Every ledger document locks <code>account</code>, <code>amount</code>, <code>transaction</code>, and <code>type</code> (<code>CREDIT</code> | <code>DEBIT</code>) as immutable fields, guarded by Mongoose pre-hooks on update and delete operations.
              </p>
            </div>
            <div className="bento-visual" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-secondary)' }}>
              <div>pre(&apos;findOneAndUpdate&apos;) → Error</div>
              <div>pre(&apos;updateOne&apos;) / pre(&apos;deleteOne&apos;) → Error</div>
            </div>
          </div>

          <div className="bento-card arch-card-anim">
            <div>
              <div className="bento-icon bento-icon-blue">
                <Layers size={20} />
              </div>
              <h2 className="bento-title">2. Dynamic Balance Aggregation</h2>
              <p className="bento-desc">
                <code>accountSchema.methods.getBalance()</code> aggregates all ledger entries for an account, summing <code>CREDIT</code> and subtracting <code>DEBIT</code> to guarantee zero reconciliation drift.
              </p>
            </div>
            <div className="bento-visual" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-secondary)' }}>
              $group → totalCredit - totalDebit = balance
            </div>
          </div>

          <div className="bento-card arch-card-anim">
            <div>
              <div className="bento-icon bento-icon-dark">
                <GitCommit size={20} />
              </div>
              <h2 className="bento-title">3. Transaction State Machine</h2>
              <p className="bento-desc">
                Transactions transition cleanly from <code>PENDING</code> to <code>COMPLETED</code> inside a MongoDB session, while supporting <code>FAILED</code> and <code>REVERSED</code> audit states and unique <code>idempotencyKey</code> enforcement.
              </p>
            </div>
            <div className="bento-visual" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['PENDING', 'COMPLETED', 'FAILED', 'REVERSED'].map((st) => (
                <span key={st} className="eq-chip" style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
                  {st}
                </span>
              ))}
            </div>
          </div>

          <div className="bento-card arch-card-anim">
            <div>
              <div className="bento-icon bento-icon-emerald">
                <CheckCircle2 size={20} />
              </div>
              <h2 className="bento-title">4. System Faucet Reservoir</h2>
              <p className="bento-desc">
                The <code>/api/transaction/system/initial-funds</code> endpoint provisions a system reservoir account if absent and mints test funds using the exact same double-entry ACID ledger pipeline.
              </p>
            </div>
            <div>
              <Link to="/register" className="btn btn-dark btn-sm">
                <span>Try in Live Console</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WorkflowShowcase />
    </main>
  );
}
