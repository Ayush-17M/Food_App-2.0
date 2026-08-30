import { useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';
import { generateId } from '../utils/format.js';

const seedAddresses = [
  { id: 'a1', label: 'Home', line: 'Flat 4B, Sunrise Apartments, Boring Road, Patna, 800001' },
  { id: 'a2', label: 'Office', line: '2nd Floor, Fraser Road, Patna, 800001' },
];

export function useAddresses() {
  const [addresses, setAddresses] = useState(() => loadFromStorage('addresses', seedAddresses));

  useEffect(() => saveToStorage('addresses', addresses), [addresses]);

  const addAddress = (payload) => {
    const newAddress = { id: generateId('a'), ...payload };
    setAddresses((prev) => [...prev, newAddress]);
    return newAddress;
  };

  const updateAddress = (id, patch) => setAddresses((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  const deleteAddress = (id) => setAddresses((prev) => prev.filter((a) => a.id !== id));

  return { addresses, addAddress, updateAddress, deleteAddress };
}
