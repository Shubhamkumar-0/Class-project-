import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import { authAPI } from '../api/authAPI';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionUnavailable, setSessionUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await authAPI.getCurrentUser();
          if (active && token === localStorage.getItem('token')) setUser(data);
        } catch (error) {
          if (active && token === localStorage.getItem('token')) {
            if (error.response?.status === 401) localStorage.removeItem('token');
            else setSessionUnavailable(true);
          }
        }
      }
      if (active) setIsLoading(false);
    };

    checkAuth();
    return () => { active = false; };
  }, []);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const { data } = await authAPI.login(email, password);
      // Backend returns { ...user, token }
      setUser(data);
      setSessionUnavailable(false);
      return data;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name, email, password, role) => {
    setIsLoading(true);
    try {
      const { data } = await authAPI.register(name, email, password, role);
      setUser(data);
      setSessionUnavailable(false);
      return data;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authAPI.logout();
    setSessionUnavailable(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        sessionUnavailable,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
