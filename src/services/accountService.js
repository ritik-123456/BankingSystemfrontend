import { apiRequest } from './apiClient';

export const accountService = {
  createAccount(currency = 'INR') {
    return apiRequest('/api/accounts', {
      method: 'POST',
      body: JSON.stringify({ currency }),
    });
  },

  getAccounts() {
    return apiRequest('/api/accounts');
  },

  getAccountBalance(accountId) {
    return apiRequest(`/api/accounts/balance/${accountId}`);
  },

  async getAccountsWithBalances() {
    const data = await this.getAccounts();
    const list = Array.isArray(data?.account) ? data.account : [];

    return Promise.all(
      list.map(async (acc) => {
        try {
          const balData = await this.getAccountBalance(acc._id);
          return { ...acc, balance: balData?.balance ?? 0 };
        } catch {
          return { ...acc, balance: 0 };
        }
      })
    );
  },
};
