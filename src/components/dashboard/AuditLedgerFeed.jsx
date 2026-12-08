import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Clock } from 'lucide-react';
import { formatShortDate } from '../../utils/formatters';

export function AuditLedgerFeed({ transactions, accounts }) {
  const [filter, setFilter] = useState('all');

  const classified = transactions.map((tx) => {
    const isSender = accounts.some((acc) => acc._id === tx.fromAccount?._id);
    const isReceiver = accounts.some((acc) => acc._id === tx.toAccount?._id);

    let type = 'debit';
    let titleText = 'Outgoing Transfer';

    if (isReceiver && !isSender) {
      type = 'credit';
      titleText = 'Incoming Deposit';
    } else if (isSender && isReceiver) {
      titleText = 'Self Transfer';
    }

    return {
      tx,
      type,
      titleText,
      fromName: tx.fromAccount?.user?.name || 'External Account',
      toName: tx.toAccount?.user?.name || 'External Account',
    };
  });

  const filtered = classified.filter((item) => (filter === 'all' ? true : item.type === filter));

  return (
    <div className="surface-card ledger-panel">
      <div className="section-header" style={{ marginBottom: '12px' }}>
        <h3 className="section-title">Audit Ledger Feed</h3>
        <Clock size={16} color="var(--ink-muted)" />
      </div>

      <div className="ledger-filter-row">
        {[
          { key: 'all', label: 'All' },
          { key: 'credit', label: 'Credits' },
          { key: 'debit', label: 'Debits' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`filter-chip ${filter === tab.key ? 'active' : ''}`}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state" style={{ flexGrow: 1 }}>
          <Clock size={32} />
          <p style={{ fontSize: '13px', margin: 0 }}>No ledger entries found for this filter</p>
        </div>
      ) : (
        <div className="ledger-timeline">
          {filtered.map(({ tx, type, titleText, fromName, toName }) => (
            <div key={tx._id} className="ledger-item">
              <div className="ledger-meta">
                <div className={`ledger-icon-box ledger-icon-${type}`}>
                  {type === 'debit' ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                </div>
                <div className="ledger-desc">
                  <span className="ledger-title">{titleText}</span>
                  <span className="ledger-sub">{type === 'debit' ? `to: ${toName}` : `from: ${fromName}`}</span>
                  <span className="ledger-date">{formatShortDate(tx.createdAt)}</span>
                </div>
              </div>

              <div className="ledger-financials">
                <span className={`ledger-amount ${type}`}>
                  {type === 'debit' ? '-' : '+'}
                  {tx.amount.toLocaleString()} INR
                </span>
                <span className={`ledger-status ${(tx.status || 'COMPLETED').toLowerCase()}`}>
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
