import { Link } from '../../router/Router';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link">
              <BrandLogo />
              <span>Ledger Vault</span>
            </Link>
            <p className="footer-tagline">
              Double-entry banking infrastructure powered by immutable ledger registers, atomic MongoDB sessions, and idempotent settlement.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-list">
              <li>
                <Link to="/" className="footer-link">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/architecture" className="footer-link">
                  Ledger Architecture
                </Link>
              </li>
              <li>
                <Link to="/security" className="footer-link">
                  Security Model
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Console</h4>
            <ul className="footer-list">
              <li>
                <Link to="/register" className="footer-link">
                  Create Vault Profile
                </Link>
              </li>
              <li>
                <Link to="/login" className="footer-link">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="footer-link">
                  Dashboard Console
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Core Guarantees</h4>
            <ul className="footer-list">
              <li className="footer-link">Immutable DEBIT / CREDIT</li>
              <li className="footer-link">MongoDB ACID Sessions</li>
              <li className="footer-link">Idempotency Deduplication</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ledger Vault. Built on double-entry accounting.</span>
          <span>Express • MongoDB • React</span>
        </div>
      </div>
    </footer>
  );
}
