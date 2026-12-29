import { useCallback, useEffect, useState } from 'react';
import { getRestaurants as getRestaurantsRequest } from '../utils/api.js';

function mapRestaurant(restaurant) {
  return {
    ...restaurant,
    id: String(restaurant.id),
    name: restaurant.name ?? restaurant.restaurantName ?? '',
    cuisine: restaurant.cuisine ?? restaurant.cuisineType ?? '',
    location: restaurant.location ?? restaurant.restAddress ?? '',
    image: restaurant.image ?? restaurant.coverImageUrl ?? restaurant.logo ?? restaurant.logoUrl ?? '',
  };
}

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const result = await getRestaurantsRequest();
      if (!Array.isArray(result)) {
        throw new Error('The backend returned an invalid restaurant response.');
      }
      setRestaurants(result.map(mapRestaurant));
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load restaurants.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const updateRestaurant = (id, patch) => {
    setRestaurants((prev) => prev.map((restaurant) => (
      restaurant.id === String(id) ? { ...restaurant, ...patch } : restaurant
    )));
  };

  const getById = (id) => restaurants.find((r) => r.id === String(id));

  return { restaurants, loading, loadError, reload, updateRestaurant, getById };
}
