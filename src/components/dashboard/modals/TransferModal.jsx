import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Modal } from '../../common/Modal';
import { transactionService, makeIdempotencyKey } from '../../../services/transactionService';
import { getCardMeta } from '../../../utils/formatters';

export function TransferModal({ isOpen, onClose, accounts, onSuccess, showToast }) {
  const [fromAccount, setFromAccount] = useState(() => accounts[0]?._id || '');
  const [toAccount, setToAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [progress, setProgress] = useState(0); // 0 Idle, 1 Processing, 2 Success, 3 Error
  const [message, setMessage] = useState('');

  const selectedFrom = fromAccount || accounts[0]?._id || '';

  const handleClose = () => {
    setProgress(0);
    setMessage('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFrom) {
      showToast('Please select a sender account.', 'error');
      return;
    }
    if (!toAccount) {
      showToast('Please enter the target account ID.', 'error');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      showToast('Please enter a valid transfer amount.', 'error');
      return;
    }

    const sourceAccount = accounts.find((a) => a._id === selectedFrom);
    if (sourceAccount && sourceAccount.balance < parseFloat(amount)) {
      showToast('Insufficient funds in the selected account.', 'error');
      return;
    }

    try {
      setProgress(1);
      setMessage('Submitting ledger instruction to network...');

      await transactionService.createTransaction({
        fromAccount: selectedFrom,
        toAccount,
        amount,
        idempotencyKey: makeIdempotencyKey('tx'),
      });

      setProgress(2);
      setMessage('Transaction completed successfully! Ledger updated.');
      showToast('Transfer completed successfully.', 'success');
      setToAccount('');
      setAmount('');
      onSuccess();
    } catch (err) {
      setProgress(3);
      setMessage(err.message || 'Network ledger rejected the transaction.');
      showToast(err.message || 'Transfer failed.', 'error');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Initiate Assets Transfer">
      {progress === 0 ? (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Debit Source Account</label>
            <select
              className="form-control"
              value={selectedFrom}
              onChange={(e) => setFromAccount(e.target.value)}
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
            <label className="form-label">Beneficiary Account ID</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter 24-character Account MongoDB ID"
              value={toAccount}
              onChange={(e) => setToAccount(e.target.value)}
              required
            />
            <small style={{ color: 'var(--ink-muted)', fontSize: '11px', marginTop: '4px' }}>
              Double check the recipient ID to avoid asset lockups.
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Amount (INR)</label>
            <input
              type="number"
              className="form-control"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              required
            />
          </div>

          <button type="submit" className="btn btn-dark" style={{ width: '100%', marginTop: '12px' }}>
            Execute Ledger Entries
          </button>
        </form>
      ) : (
        <div className="pending-overlay">
          {progress === 1 && (
            <>
              <div className="spinner" />
              <h4 style={{ margin: '8px 0 0' }}>Transaction Processing</h4>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '14px', margin: 0 }}>{message}</p>
            </>
          )}

          {progress === 2 && (
            <>
              <CheckCircle2 size={48} color="var(--accent-emerald)" />
              <h4 style={{ margin: '8px 0 0' }}>Transfer Complete</h4>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '14px', margin: 0 }}>{message}</p>
              <button type="button" className="btn btn-dark" style={{ marginTop: '12px' }} onClick={handleClose}>
                Return to Dashboard
              </button>
            </>
          )}

          {progress === 3 && (
            <>
              <AlertCircle size={48} color="var(--danger)" />
              <h4 style={{ margin: '8px 0 0' }}>Transfer Rejected</h4>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '14px', margin: 0 }}>{message}</p>
              <button type="button" className="btn btn-secondary" style={{ marginTop: '12px' }} onClick={() => setProgress(0)}>
                Adjust Parameters and Retry
              </button>
            </>
          )}
        </div>
      )}
    </Modal>
  );
}
