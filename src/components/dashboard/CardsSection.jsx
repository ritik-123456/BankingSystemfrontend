import { CreditCard, PlusCircle } from 'lucide-react';
import { BankingCard } from './BankingCard';

export function CardsSection({ accounts, onIssueCard, onCopyAccount }) {
  return (
    <div className="surface-card panel-box">
      <div className="section-header">
        <h3 className="section-title">My Banking Cards</h3>
        <button type="button" className="btn btn-dark btn-sm" onClick={onIssueCard}>
          <PlusCircle size={14} />
          <span>Issue Card</span>
        </button>
      </div>

      {accounts.length === 0 ? (
        <div className="empty-state">
          <CreditCard size={40} />
          <p style={{ margin: 0 }}>You do not have any bank accounts yet.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={onIssueCard}>
            Create Your First Account
          </button>
        </div>
      ) : (
        <div className="cards-container">
          {accounts.map((acc, index) => (
            <BankingCard key={acc._id} account={acc} index={index} onCopy={onCopyAccount} />
          ))}
        </div>
      )}
    </div>
  );
}
