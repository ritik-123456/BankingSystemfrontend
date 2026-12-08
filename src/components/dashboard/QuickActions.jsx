import { ArrowRightLeft, Droplet } from 'lucide-react';

export function QuickActions({ onOpenTransfer, onOpenFaucet }) {
  return (
    <div className="surface-card panel-box">
      <div className="section-header" style={{ marginBottom: '14px' }}>
        <h3 className="section-title">Terminal Console</h3>
      </div>

      <div className="quick-actions-grid">
        <button type="button" className="quick-action-btn" onClick={onOpenTransfer}>
          <ArrowRightLeft size={22} />
          <span className="quick-action-label">New Transfer</span>
        </button>

        <button type="button" className="quick-action-btn emerald" onClick={onOpenFaucet}>
          <Droplet size={22} />
          <span className="quick-action-label">Test Faucet</span>
        </button>
      </div>
    </div>
  );
}
