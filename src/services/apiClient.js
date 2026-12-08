/**
 * Centralized API client for Ledger Vault backend requests.
 */

export async function apiRequest(endpoint, options = {}) {
  const token = options.token ?? localStorage.getItem('token') ?? '';
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(endpoint, {
    ...options,
    headers,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = undefined;
  }

  if (!response.ok) {
    if (!data && response.status >= 500) {
      throw new Error('Cannot reach the backend server on port 3000. Start BankingsystemBackend first.');
    }
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }

  return data;
}
