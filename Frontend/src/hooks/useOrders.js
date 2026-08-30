import { useEffect, useState } from 'react';
import { seedOrders } from '../data/orders.js';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';
import { generateId } from '../utils/format.js';

// Customer-facing order history, persisted to localStorage. Seeded once on
// first run so Orders/Tracking pages aren't empty before a real order exists.
export function useOrders() {
  const [orders, setOrders] = useState(() => loadFromStorage('orders', seedOrders));

  useEffect(() => saveToStorage('orders', orders), [orders]);

  const placeOrder = (order) => {
    const newOrder = { id: generateId('ORD'), status: 'Order Placed', placedOn: new Date().toISOString(), ...order };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const cancelOrder = (id) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o)));
  };

  const advanceOrderStatus = (id, nextStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: nextStatus } : o)));
  };

  const getById = (id) => orders.find((o) => o.id === id);

  return { orders, placeOrder, cancelOrder, advanceOrderStatus, getById };
}
