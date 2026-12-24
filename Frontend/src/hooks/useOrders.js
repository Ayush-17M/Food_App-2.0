import { useState } from 'react';
import { generateId } from '../utils/format.js';

export function useOrders() {
  const [orders, setOrders] = useState([]);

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
