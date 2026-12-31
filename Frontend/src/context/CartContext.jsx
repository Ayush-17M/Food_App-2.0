import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getFromStorage, setToStorage } from '../utils/storage.js';

const CartContext = createContext(null);

const TAX_RATE = 0.05;
const DELIVERY_FEE = 30;

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = getFromStorage('cart');
    return Array.isArray(saved) ? saved : [];
  });
  const [savedForLater, setSavedForLater] = useState(() => {
    const saved = getFromStorage('saved_for_later');
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    setToStorage('cart', items);
  }, [items]);

  useEffect(() => {
    setToStorage('saved_for_later', savedForLater);
  }, [savedForLater]);

  const addToCart = (food, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === food.id);
      if (existing) {
        return prev.map((i) => (i.id === food.id ? { ...i, quantity: i.quantity + quantity } : i));
      }
      return [...prev, { ...food, quantity }];
    });
    toast.success(`${food.name} added to cart`);
  };

  const removeFromCart = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return removeFromCart(id);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const saveForLater = (id) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    setSavedForLater((prev) => [...prev, item]);
    removeFromCart(id);
  };

  const moveToCart = (id) => {
    const item = savedForLater.find((i) => i.id === id);
    if (!item) return;
    setSavedForLater((prev) => prev.filter((i) => i.id !== id));
    addToCart(item, item.quantity);
  };

  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const deliveryFee = subtotal === 0 ? 0 : DELIVERY_FEE;
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + deliveryFee + tax;
    return { subtotal, deliveryFee, tax, total };
  }, [items]);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, savedForLater, totals, itemCount, addToCart, removeFromCart, updateQuantity, saveForLater, moveToCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
