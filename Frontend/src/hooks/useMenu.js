import { useState } from 'react';
import { generateId } from '../utils/format.js';

export function useMenu() {
  const [foods, setFoods] = useState([]);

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
