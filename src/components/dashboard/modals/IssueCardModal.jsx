import { useState } from 'react';
import { Modal } from '../../common/Modal';
import { accountService } from '../../../services/accountService';
import { saveCardMeta } from '../../../utils/formatters';

const CARD_THEMES = [
  { value: 'blue', color: 'linear-gradient(135deg, #2563eb, #1d4ed8)', label: 'Blue' },
  { value: 'green', color: 'linear-gradient(135deg, #059669, #047857)', label: 'Green' },
  { value: 'purple', color: 'linear-gradient(135deg, #7c3aed, #6d28d9)', label: 'Purple' },
  { value: 'orange', color: 'linear-gradient(135deg, #ea580c, #c2410c)', label: 'Orange' },
  { value: 'slate', color: 'linear-gradient(135deg, #475569, #334155)', label: 'Slate' },
];

export function IssueCardModal({ isOpen, onClose, onSuccess, showToast }) {
  const [bankName, setBankName] = useState('SimpleBank');
  const [currency, setCurrency] = useState('INR');
  const [cardType, setCardType] = useState('DEBIT');
  const [cardColor, setCardColor] = useState('blue');
  const [isCreating, setIsCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      const data = await accountService.createAccount(currency);
      saveCardMeta(data.account._id, {
        bankName: bankName || 'SimpleBank',
        cardColor: cardColor || 'blue',
        cardType: cardType || 'DEBIT',
        currency: currency || 'INR',
      });

      showToast('New customized bank card issued successfully!', 'success');
      setBankName('SimpleBank');
      setCurrency('INR');
      setCardColor('blue');
      setCardType('DEBIT');
      onClose();
      onSuccess();
    } catch (err) {
      showToast(err.message || 'Failed to create account.', 'error');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Issue New Bank Card" maxWidth="420px">
      <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: 0, marginBottom: '20px' }}>
        Configure your card attributes. Custom details are persisted locally.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Bank Name</label>
          <input
            type="text"
            className="form-control"
            value={bankName}
            onChange={(e) => setBankName(e.target.value)}
            placeholder="e.g. Chase, HDFC, SimpleBank"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Currency</label>
          <select className="form-control" value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="JPY">JPY (¥)</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Card Type</label>
          <select className="form-control" value={cardType} onChange={(e) => setCardType(e.target.value)}>
            <option value="DEBIT">Debit Card</option>
            <option value="CREDIT">Credit Card</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Card Color Theme</label>
          <div style={{ display: 'flex', gap: '12px', marginTop: '8px', justifyContent: 'center' }}>
            {CARD_THEMES.map((theme) => (
              <button
                key={theme.value}
                type="button"
                onClick={() => setCardColor(theme.value)}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: theme.color,
                  border: cardColor === theme.value ? '2.5px solid var(--ink)' : '2.5px solid transparent',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                  transition: 'transform 0.18s ease',
                  transform: cardColor === theme.value ? 'scale(1.14)' : 'scale(1)',
                }}
                title={theme.label}
                aria-label={theme.label}
              />
            ))}
          </div>
        </div>

        <button type="submit" className="btn btn-dark" style={{ width: '100%', marginTop: '18px' }} disabled={isCreating}>
          {isCreating ? 'Issuing Card...' : 'Issue Card'}
        </button>
      </form>
    </Modal>
  );
}
