import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { LogOut, Menu, X, ArrowRight, LayoutDashboard } from 'lucide-react';
import { Link, NavLink } from '../../router/Router';
import { BrandLogo } from './BrandLogo';
import { useRouter } from '../../hooks/useRouter';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const { navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    showToast('Logged out successfully.', 'info');
    navigate('/');
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'LV';

  return (
    <div className="navbar-wrapper">
      <header ref={navRef} className={`site-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
            <BrandLogo />
            <span>Ledger Vault</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            <NavLink to="/" exact className="nav-link">
              Overview
            </NavLink>
            <NavLink to="/architecture" className="nav-link">
              Architecture
            </NavLink>
            <NavLink to="/security" className="nav-link">
              Security
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard" className="nav-link">
                Console
              </NavLink>
            )}
          </nav>

          <div className="nav-actions">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn btn-secondary btn-sm">
                  <LayoutDashboard size={14} />
                  <span>Console</span>
                </Link>
                <div className="avatar-pill" title={user?.email}>
                  <span className="avatar-dot">{initials}</span>
                  <span>{user?.name}</span>
                </div>
                <button type="button" className="btn btn-danger-outline btn-sm" onClick={handleLogout}>
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-dark btn-sm">
                  <span>Open Account</span>
                  <ArrowRight size={14} />
                </Link>
              </>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          <NavLink to="/" exact className="nav-link" onClick={() => setMobileOpen(false)}>
            Overview
          </NavLink>
          <NavLink to="/architecture" className="nav-link" onClick={() => setMobileOpen(false)}>
            Architecture
          </NavLink>
          <NavLink to="/security" className="nav-link" onClick={() => setMobileOpen(false)}>
            Security
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className="nav-link" onClick={() => setMobileOpen(false)}>
                Console
              </NavLink>
              <button type="button" className="btn btn-danger-outline btn-sm" onClick={handleLogout}>
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <Link to="/login" className="btn btn-secondary btn-sm" onClick={() => setMobileOpen(false)}>
                Sign In
              </Link>
              <Link to="/register" className="btn btn-dark btn-sm" onClick={() => setMobileOpen(false)}>
                Open Account
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
