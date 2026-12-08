import { useCallback, useEffect, useState } from 'react';
import { accountService } from '../services/accountService';
import { transactionService } from '../services/transactionService';

export function useDashboardData({ isAuthenticated, showToast }) {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  const loadData = useCallback(async () => {
    const [accResult, txResult] = await Promise.all([
      accountService.getAccountsWithBalances().catch((err) => {
        console.error(err);
        showToast('Could not load accounts list.', 'error');
        return null;
      }),
      transactionService.getTransactions().catch((err) => {
        console.error(err);
        showToast('Could not retrieve transaction history.', 'error');
        return null;
      }),
    ]);

    return {
      accounts: accResult,
      transactions: Array.isArray(txResult?.transactions) ? txResult.transactions : null,
    };
  }, [showToast]);

  const refreshDashboardData = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingData(true);
    const result = await loadData();
    if (result.accounts !== null) setAccounts(result.accounts);
    if (result.transactions !== null) setTransactions(result.transactions);
    setLoadingData(false);
  }, [isAuthenticated, loadData]);

  useEffect(() => {
    if (!isAuthenticated) return undefined;

    let cancelled = false;
    loadData().then((result) => {
      if (cancelled) return;
      if (result.accounts !== null) setAccounts(result.accounts);
      if (result.transactions !== null) setTransactions(result.transactions);
    });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, loadData]);

  const displayedAccounts = isAuthenticated ? accounts : [];
  const displayedTransactions = isAuthenticated ? transactions : [];
  const totalBalance = displayedAccounts.reduce((acc, current) => acc + (current.balance || 0), 0);

  return {
    accounts: displayedAccounts,
    transactions: displayedTransactions,
    loadingData,
    totalBalance,
    refreshDashboardData,
  };
}
