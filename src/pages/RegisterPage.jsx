import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, CreditCard } from 'lucide-react';
import { Link } from '../router/Router';
import { BrandLogo } from '../components/common/BrandLogo';
import { useRouter } from '../hooks/useRouter';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { gsap } from '../utils/gsapConfig';

export function RegisterPage() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const { navigate } = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.auth-reveal-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.auth-float-card', {
        y: -7,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast('Please complete all form fields.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await register(name, email, password);
      showToast('Registration successful! Welcome aboard.', 'success');
      navigate('/dashboard');
    } catch (err) {
      showToast(err.message || 'Registration failed.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main ref={pageRef} className="auth-page-shell">
      <div className="auth-split-wrapper auth-reveal-anim">
        <section className="auth-form-pane">
          <div className="auth-card-modern">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <Link to="/" className="brand-link" style={{ fontSize: '15px' }}>
                <BrandLogo compact />
                <span>Ledger Vault</span>
              </Link>

              <div className="auth-badge-pill" style={{ marginBottom: 0 }}>
                <Sparkles size={12} />
                <span>Open Account</span>
              </div>
            </div>

            <h1 className="auth-title">Create your vault</h1>
            <p className="auth-subtitle">
              Open a free Ledger Vault profile to issue virtual cards and test atomic transfers.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="register-name">
                  Full Name
                </label>
                <input
                  id="register-name"
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="register-email">
                  Email Address
                </label>
                <input
                  id="register-email"
                  type="email"
                  className="form-control"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="register-password">
                  Password (Min. 6 chars)
                </label>
                <input
                  id="register-password"
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />
              </div>

              <button type="submit" className="btn btn-lg auth-submit-btn" disabled={submitting}>
                <span>{submitting ? 'Creating Profile...' : 'Open Free Account'}</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="auth-footer-note">
              Already registered?
              <Link to="/login" className="auth-link">
                Sign in
              </Link>
            </p>
          </div>
        </section>

        <aside className="auth-visual-pane">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontSize: '13px', fontWeight: 700 }}>
            <Sparkles size={15} />
            <span>Instant Sandbox Liquidity</span>
          </div>

          <div className="auth-preview-card auth-float-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#6366f1' }}>Virtual Vault Preview</span>
              <CreditCard size={18} color="#ec4899" />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', lineHeight: 1.25, margin: '0 0 14px', color: 'var(--ink)' }}>
              Start testing in under 30 seconds.
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: '#334155', fontSize: '13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                <CheckCircle2 size={16} color="#6366f1" />
                <span>Issue multi-currency virtual bank cards</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                <CheckCircle2 size={16} color="#ec4899" />
                <span>Mint test funds via the System Faucet</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                <CheckCircle2 size={16} color="#2563eb" />
                <span>Audit every debit &amp; credit in real time</span>
              </div>
            </div>
          </div>

          <div className="auth-trust-card">
            <CheckCircle2 size={20} color="#ec4899" />
            <span>Automated welcome &amp; transaction email confirmations</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
