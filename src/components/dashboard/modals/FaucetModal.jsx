import { useState } from 'react';
import { Modal } from '../../common/Modal';
import { transactionService, makeIdempotencyKey } from '../../../services/transactionService';
import { getCardMeta } from '../../../utils/formatters';

export function FaucetModal({ isOpen, onClose, accounts, onSuccess, showToast }) {
  const [toAccount, setToAccount] = useState(() => accounts[0]?._id || '');
  const [amount, setAmount] = useState('10000');
  const [isFunding, setIsFunding] = useState(false);

  const selectedAccountId = toAccount || accounts[0]?._id || '';
  const selectedAccount = accounts.find((acc) => acc._id === selectedAccountId);
  const currency = getCardMeta(selectedAccount).currency || 'INR';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAccountId) {
      showToast('Please select an account to fund.', 'error');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      showToast('Please specify a positive faucet amount.', 'error');
      return;
    }

    setIsFunding(true);
    try {
      await transactionService.createInitialFunds({
        toAccount: selectedAccountId,
        amount,
        idempotencyKey: makeIdempotencyKey('faucet'),
      });

      showToast(`Deposited ${parseFloat(amount).toLocaleString()} ${currency} into account!`, 'success');
      onClose();
      onSuccess();
    } catch (err) {
      showToast(err.message || 'Faucet funding failed.', 'error');
    } finally {
      setIsFunding(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Test Funds Faucet">
      <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginTop: 0, marginBottom: '20px', lineHeight: 1.5 }}>
        Fund your testing account with mock assets from the SimpleBank central system bank reservoir.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Beneficiary Account</label>
          <select
            className="form-control"
            value={selectedAccountId}
            onChange={(e) => setToAccount(e.target.value)}
          >
            {accounts.map((acc, idx) => {
              const meta = getCardMeta(acc, idx);
              return (
                <option key={acc._id} value={acc._id}>
                  {meta.bankName} - {acc._id.slice(-8)} (Bal: {(acc.balance || 0).toLocaleString()} {meta.currency})
                </option>
              );
            })}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Select Deposit Sum ({currency})</label>
          <select className="form-control" value={amount} onChange={(e) => setAmount(e.target.value)}>
            <option value="500">500 {currency}</option>
            <option value="5000">5,000 {currency}</option>
            <option value="10000">10,000 {currency}</option>
            <option value="50000">50,000 {currency}</option>
            <option value="100000">100,000 {currency}</option>
          </select>
        </div>

        <button type="submit" className="btn btn-emerald" style={{ width: '100%', marginTop: '12px' }} disabled={isFunding}>
          {isFunding ? 'Injecting Funds...' : 'Inject Test Funds'}
        </button>
      </form>
    </Modal>
  );
}
