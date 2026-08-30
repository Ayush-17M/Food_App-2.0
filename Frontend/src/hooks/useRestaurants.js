import { useEffect, useState } from 'react';
import { restaurants as seedRestaurants } from '../data/restaurants.js';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';

// Restaurant catalog merged with any edits made from the Restaurant
// dashboard's Profile page (name, open/closed, address, etc.), so a change
// made there is immediately reflected on the customer-facing pages.
export function useRestaurants() {
  const [overrides, setOverrides] = useState(() => loadFromStorage('restaurant_overrides', {}));

  useEffect(() => saveToStorage('restaurant_overrides', overrides), [overrides]);

  const restaurants = seedRestaurants.map((r) => ({ ...r, ...(overrides[r.id] || {}) }));

  const updateRestaurant = (id, patch) => {
    setOverrides((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  };

  const getById = (id) => restaurants.find((r) => r.id === id);

  return { restaurants, updateRestaurant, getById };
}
