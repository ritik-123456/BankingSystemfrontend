import { apiRequest } from './apiClient';

export function makeIdempotencyKey(prefix = 'tx') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

export const transactionService = {
  getTransactions() {
    return apiRequest('/api/transaction');
  },

  createTransaction({ fromAccount, toAccount, amount, idempotencyKey }) {
    return apiRequest('/api/transaction', {
      method: 'POST',
      body: JSON.stringify({
        fromAccount,
        toAccount,
        amount: parseFloat(amount),
        idempotencyKey: idempotencyKey || makeIdempotencyKey('tx'),
      }),
    });
  },

  createInitialFunds({ toAccount, amount, idempotencyKey }) {
    return apiRequest('/api/transaction/system/initial-funds', {
      method: 'POST',
      body: JSON.stringify({
        toAccount,
        amount: parseFloat(amount),
        idempotencyKey: idempotencyKey || makeIdempotencyKey('faucet'),
      }),
    });
  },
};
