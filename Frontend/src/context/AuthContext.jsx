import { createContext, useContext, useEffect, useState } from 'react';
import { seedUsers } from '../data/users.js';
import { loadFromStorage, saveToStorage, removeFromStorage } from '../utils/storage.js';
import { generateId } from '../utils/format.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // "users" is the full mock user table (seeded once), separate from
  // "session" which is just who's currently logged in.
  const [users, setUsers] = useState(() => loadFromStorage('users', seedUsers));

  useEffect(() => {
    saveToStorage('users', users);
  }, [users]);

  useEffect(() => {
    const session = loadFromStorage('session', null);
    setUser(session);
    setLoading(false);
  }, []);

  const persistSession = (userData) => {
    saveToStorage('session', userData);
    setUser(userData);
  };

  const login = ({ email, password }) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { success: false, message: 'No account found with that email.' };
    if (found.password !== password) return { success: false, message: 'Incorrect password.' };
    const { password: _pw, ...safeUser } = found;
    persistSession(safeUser);
    return { success: true, user: safeUser };
  };

  const registerUser = (payload) => {
    if (users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser = { id: generateId('u'), role: 'USER', ...payload };
    setUsers((prev) => [...prev, newUser]);
    const { password: _pw, ...safeUser } = newUser;
    persistSession(safeUser);
    return { success: true, user: safeUser };
  };

  const registerRestaurant = (payload) => {
    if (users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser = { id: generateId('rest'), role: 'RESTAURANT', ...payload };
    setUsers((prev) => [...prev, newUser]);
    const { password: _pw, ...safeUser } = newUser;
    persistSession(safeUser);
    return { success: true, user: safeUser };
  };

  const resetPassword = (email, newPassword) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!exists) return { success: false, message: 'No account found with that email.' };
    setUsers((prev) => prev.map((u) => (u.email.toLowerCase() === email.toLowerCase() ? { ...u, password: newPassword } : u)));
    return { success: true };
  };

  const logout = () => {
    removeFromStorage('session');
    setUser(null);
  };

  const updateUser = (patch) => {
    setUser((prev) => {
      const next = { ...prev, ...patch };
      saveToStorage('session', next);
      setUsers((prevUsers) => prevUsers.map((u) => (u.id === next.id ? { ...u, ...patch } : u)));
      return next;
    });
  };

  const deleteAccount = () => {
    if (!user) return;
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    logout();
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isAuthenticated: !!user, login, registerUser, registerRestaurant, resetPassword, logout, updateUser, deleteAccount }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
