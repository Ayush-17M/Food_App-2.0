import { useState } from 'react';
import { generateId } from '../utils/format.js';

export function useCategories() {
  const [categories, setCategories] = useState([]);

  const addCategory = (name, emoji = '🍽️') => {
    const newCategory = { id: generateId('c'), name, emoji };
    setCategories((prev) => [...prev, newCategory]);
    return newCategory;
  };

  const updateCategory = (id, patch) => setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  const deleteCategory = (id) => setCategories((prev) => prev.filter((c) => c.id !== id));

  return { categories, addCategory, updateCategory, deleteCategory };
}
