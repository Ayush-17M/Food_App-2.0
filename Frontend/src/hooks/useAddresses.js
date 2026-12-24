import { useState } from 'react';
import { generateId } from '../utils/format.js';

export function useAddresses() {
  const [addresses, setAddresses] = useState([]);

  const addAddress = (payload) => {
    const newAddress = { id: generateId('a'), ...payload };
    setAddresses((prev) => [...prev, newAddress]);
    return newAddress;
  };

  const deleteAddress = (id) => setAddresses((prev) => prev.filter((a) => a.id !== id));

  return { addresses, addAddress, deleteAddress };
}
