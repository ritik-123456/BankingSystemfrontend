import { useCallback, useState } from 'react';
import { AuthContext } from './contexts';
import { authService } from '../services/authService';

function readStoredUser() {
  try {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');

  const persistSession = useCallback((nextUser, nextToken) => {
    localStorage.setItem('token', nextToken);
    localStorage.setItem('user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const login = useCallback(
    async (email, password) => {
      const data = await authService.login(email, password);
      persistSession(data.user, data.token);
      return data;
    },
    [persistSession]
  );

  const register = useCallback(
    async (name, email, password) => {
      const data = await authService.register(name, email, password);
      persistSession(data.user, data.token);
      return data;
    },
    [persistSession]
  );

  const logout = useCallback(async () => {
    try {
      if (token) {
        await authService.logout(token);
      }
    } catch (err) {
      console.error('Logout endpoint failure', err);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken('');
      setUser(null);
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: Boolean(user && token), login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
