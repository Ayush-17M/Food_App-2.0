import { useEffect, useState } from 'react';
import { seedRestaurantOrders } from '../data/orders.js';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';

// Restaurant-side order queue (accept/reject/prepare/etc.), persisted
// separately from the customer's own order history.
export function useRestaurantOrders() {
  const [orders, setOrders] = useState(() => loadFromStorage('restaurant_orders', seedRestaurantOrders));

  useEffect(() => saveToStorage('restaurant_orders', orders), [orders]);

  const setStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return { orders, setOrders, setStatus };
}
