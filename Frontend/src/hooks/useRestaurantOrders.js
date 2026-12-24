import { useState } from 'react';

export function useRestaurantOrders() {
  const [orders, setOrders] = useState([]);

  const setStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return { orders, setOrders, setStatus };
}
