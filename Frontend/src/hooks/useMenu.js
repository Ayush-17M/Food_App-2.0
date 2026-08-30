import { useEffect, useState } from 'react';
import { foods as seedFoods } from '../data/foods.js';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';
import { generateId } from '../utils/format.js';

// All food items across every restaurant, persisted to localStorage so
// additions/edits/deletes made in the Restaurant dashboard are reflected
// immediately in the customer-facing Food/Restaurant pages too.
export function useMenu() {
  const [foods, setFoods] = useState(() => loadFromStorage('foods', seedFoods));

  useEffect(() => saveToStorage('foods', foods), [foods]);

  const addFood = (food) => {
    const newFood = { id: generateId('f'), rating: 4.3, ...food };
    setFoods((prev) => [...prev, newFood]);
    return newFood;
  };

  const updateFood = (id, patch) => {
    setFoods((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  const deleteFood = (id) => {
    setFoods((prev) => prev.filter((f) => f.id !== id));
  };

  return { foods, addFood, updateFood, deleteFood };
}
