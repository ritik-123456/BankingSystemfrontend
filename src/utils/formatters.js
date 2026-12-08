export function getCardMeta(account, fallbackIndex = 0) {
  const defaultMeta = {
    bankName: 'SimpleBank',
    cardColor: fallbackIndex % 3 === 0 ? 'blue' : fallbackIndex % 3 === 1 ? 'green' : 'slate',
    cardType: 'DEBIT',
    currency: account?.currency || 'INR',
  };

  if (!account?._id) return defaultMeta;

  try {
    const raw = localStorage.getItem(`card_meta_${account._id}`);
    if (!raw) return defaultMeta;
    return { ...defaultMeta, ...JSON.parse(raw) };
  } catch {
    return defaultMeta;
  }
}

export function saveCardMeta(accountId, meta) {
  if (!accountId) return;
  localStorage.setItem(`card_meta_${accountId}`, JSON.stringify(meta));
}

export function formatCurrency(amount, currency = 'INR') {
  const numeric = Number(amount) || 0;
  return `${numeric.toLocaleString()} ${currency}`;
}

export function formatShortDate(dateValue) {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleString(undefined, {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

export function maskAccountId(id = '') {
  if (id.length <= 12) return id;
  return `${id.slice(0, 4)} •••• ${id.slice(-6)}`;
}
