import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, ArrowRight, Lock, ArrowUpRight } from 'lucide-react';
import { Link } from '../router/Router';
import { BrandLogo } from '../components/common/BrandLogo';
import { useRouter } from '../hooks/useRouter';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { gsap } from '../utils/gsapConfig';

export function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const { navigate } = useRouter();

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
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please enter email and password.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const data = await login(email, password);
      showToast(`Welcome back, ${data.user.name}!`, 'success');
      navigate('/dashboard');
    } catch (err) {
      showToast(err.message || 'Login failed.', 'error');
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
                <Lock size={12} />
                <span>Sign In</span>
              </div>
            </div>

            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">
              Sign in to access your virtual banking cards, transfers, and live audit feed.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="login-password">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-lg auth-submit-btn" disabled={submitting}>
                <span>{submitting ? 'Signing in...' : 'Access Ledger Console'}</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="auth-footer-note">
              Don&apos;t have an account?
              <Link to="/register" className="auth-link">
                Open Free Account
              </Link>
            </p>
          </div>
        </section>

        <aside className="auth-visual-pane">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontSize: '13px', fontWeight: 700 }}>
            <Lock size={15} />
            <span>Protected Sessions</span>
          </div>

          <div className="auth-preview-card auth-float-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Live Vault Status
              </span>
              <span style={{ fontSize: '11px', fontWeight: 600, color: '#059669' }}>Active</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 800, color: 'var(--ink)', marginBottom: '6px' }}>
              Zero-Drift Ledger
            </div>
            <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', margin: '0 0 14px', lineHeight: 1.55 }}>
              Every transfer is atomic, idempotent, and backed by immutable credit and debit entries.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid rgba(147, 197, 253, 0.4)', fontSize: '12px', fontWeight: 600, color: '#4f46e5' }}>
              <span>Double-Entry Verified</span>
              <ArrowUpRight size={15} />
            </div>
          </div>

          <div className="auth-trust-card">
            <ShieldCheck size={22} color="#6366f1" />
            <span>JWT session protection with automatic logout revocation</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
