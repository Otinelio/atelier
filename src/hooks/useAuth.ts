import { useState, useEffect } from 'react';

export function useAuth(role: 'admin' | 'cuisine') {
  const authKey = role === 'admin' ? 'adminAuth' : 'cuisineAuth';
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    localStorage.getItem(authKey) === 'true'
  );

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === authKey) {
        setIsAuthenticated(localStorage.getItem(authKey) === 'true');
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [authKey]);

  const login = () => {
    localStorage.setItem(authKey, 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem(authKey);
    setIsAuthenticated(false);
  };

  return { isAuthenticated, login, logout };
}
