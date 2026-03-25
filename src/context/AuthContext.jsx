// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('glassUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, userData = null) => {
    // Fake login - any credentials work for demo
    const loggedUser = userData || { name: email.split('@')[0], email, username: email.split('@')[0] };
    setUser(loggedUser);
    localStorage.setItem('glassUser', JSON.stringify(loggedUser));
    return true;
  };

  const register = (userData) => {
    setUser(userData);
    localStorage.setItem('glassUser', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('glassUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);