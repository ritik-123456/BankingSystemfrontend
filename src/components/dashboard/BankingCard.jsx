import { getCardMeta, maskAccountId } from '../../utils/formatters';

export function BankingCard({ account, index, onCopy }) {
  const meta = getCardMeta(account, index);

  return (
    <div
      className={`bank-card bank-card-gradient-${meta.cardColor || 'blue'}`}
      onClick={() => onCopy(account._id, 'Account')}
      title="Click to copy full Account ID"
    >
      <div className="card-header-logo">
        <span className="card-brand-name">{meta.bankName || 'SimpleBank'}</span>
        <div className="card-chip" />
      </div>

      <div className="card-balance-section">
        <span className="card-balance-label">Balance</span>
        <span className="card-balance-val">
          {(account.balance || 0).toLocaleString()} {meta.currency || account.currency || 'INR'}
        </span>
      </div>

      <div className="card-footer-info">
        <span className="card-id">{maskAccountId(account._id)}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', opacity: 0.85, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {meta.cardType || 'DEBIT'}
          </span>
          <span className={`card-status-pill ${(account.status || 'ACTIVE').toLowerCase()}`}>
            {account.status}
          </span>
        </div>
      </div>
    </div>
  );
}
