import { createContext, useContext, useEffect, useState } from 'react';
import { getFromStorage, removeFromStorage, setToStorage } from '../utils/storage.js';

const AuthContext = createContext(null);
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// backend connectivity.
async function postJson(endpoint, payload) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Could not connect to the backend. Check that the server is running.');
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error('The backend returned an unreadable response.');
  }

  if (!response.ok) {
    throw new Error(result?.message || result?.detail || 'Request failed.');
  }

  return result;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    [
      'users',
      'orders',
      'restaurant_orders',
      'restaurant_overrides',
      'foods',
      'categories',
      'addresses',
    ].forEach(removeFromStorage);
    const savedUser = getFromStorage('session');
    setUser(savedUser && savedUser.role ? savedUser : null);
    setLoading(false);
  }, []);

  const login = async ({ accountType, usernameOrEmail, password }) => {
    const result = await postJson('/login', { accountType, usernameOrEmail, password });
    const account = result?.account;
    if (
      !account ||
      account.accountType !== accountType ||
      account.id == null ||
      !account.name ||
      !account.email
    ) {
      return { success: false, message: 'The backend returned an invalid account.' };
    }

    const safeUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      phone: account.mobile ?? account.phone ?? '',
      avatar: account.avatar ?? '',
      role: account.accountType,
      ...(account.accountType === 'RESTAURANT' ? { restaurantName: account.name } : {}),
    };
    setUser(safeUser);
    setToStorage('session', safeUser);
    return { success: true, user: safeUser };
  };

  const registerUser = (payload) => postJson('/register/user', payload);

  const registerRestaurant = (payload) => postJson('/register/restaurant', payload);

  const logout = () => {
    setUser(null);
    removeFromStorage('session');
  };

  const updateUser = (patch) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...patch };
      setToStorage('session', updated);
      return updated;
    });
  };

  const deleteAccount = () => {
    if (!user) return;
    logout();
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isAuthenticated: !!user, login, registerUser, registerRestaurant, logout, updateUser, deleteAccount }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
