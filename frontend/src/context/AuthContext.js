import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('spoorthy_token'));
  const [isAdmin, setIsAdmin] = useState(!!localStorage.getItem('spoorthy_token'));

  const login = async (username, password) => {
    const r = await axios.post('/api/auth/login', { username, password });
    setToken(r.data.token);
    setIsAdmin(true);
    localStorage.setItem('spoorthy_token', r.data.token);
    return r.data;
  };

  const logout = () => {
    setToken(null);
    setIsAdmin(false);
    localStorage.removeItem('spoorthy_token');
  };

  return (
    <AuthContext.Provider value={{ token, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
