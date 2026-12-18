import { createContext, useContext, useEffect, useState } from 'react';
import api, { getToken, setToken, clearToken } from '../services/api';

// Holds the logged-in user and the login / register / logout functions
// so every page can use them with useAuth().
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, if we have a saved token, ask the server who we are
  useEffect(() => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    api
      .get('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  // Apply the theme (light / dark) to the whole page
  useEffect(() => {
    const theme = (user && user.settings && user.settings.theme) || localStorage.getItem('ironpulse_theme') || 'light';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ironpulse_theme', theme);
  }, [user]);

  async function login(email, password) {
    const data = await api.post('/auth/login', { email, password });
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  async function register(name, email, password) {
    const data = await api.post('/auth/register', { name, email, password });
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  const units = (user && user.settings && user.settings.units) || 'kg';

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout, units }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
