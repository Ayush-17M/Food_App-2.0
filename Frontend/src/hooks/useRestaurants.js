import { useState } from 'react';

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);

  const updateRestaurant = (id, patch) => {
    setRestaurants((prev) => prev.map((restaurant) => (
      restaurant.id === id ? { ...restaurant, ...patch } : restaurant
    )));
  };

  const getById = (id) => restaurants.find((r) => r.id === id);

  return { restaurants, updateRestaurant, getById };
}
