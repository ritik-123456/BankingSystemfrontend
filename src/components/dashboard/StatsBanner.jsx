import { Wallet, CreditCard, RefreshCw } from 'lucide-react';

export function StatsBanner({ totalBalance, accountsCount, loadingData, onRefresh }) {
  return (
    <section className="stats-row full-width">
      <div className="stat-card">
        <div className="stat-info">
          <span className="stat-label">Net Consolidated Balance</span>
          <span className="stat-value">{totalBalance.toLocaleString()} INR</span>
        </div>
        <div className="stat-icon-wrapper stat-icon-primary">
          <Wallet size={20} />
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-info">
          <span className="stat-label">Active Virtual Accounts</span>
          <span className="stat-value">{accountsCount}</span>
        </div>
        <div className="stat-icon-wrapper stat-icon-secondary">
          <CreditCard size={20} />
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-info">
          <span className="stat-label">Ledger Synchronization</span>
          <span className="stat-value">{loadingData ? 'Syncing...' : 'Active'}</span>
        </div>
        <button
          type="button"
          className="stat-icon-wrapper stat-icon-accent"
          style={{ border: 'none', cursor: 'pointer' }}
          onClick={onRefresh}
          title="Refresh ledger data"
          aria-label="Refresh ledger data"
        >
          <RefreshCw size={20} className={loadingData ? 'spin' : ''} />
        </button>
      </div>
    </section>
  );
}
