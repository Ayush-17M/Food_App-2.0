import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  createFood as createFoodRequest,
  deleteFood as deleteFoodRequest,
  getFoods,
  getRestaurantFoods,
  updateFood as updateFoodRequest,
} from '../utils/api.js';

function mapFood(food) {
  return {
    ...food,
    id: String(food.id),
    restaurantId: String(food.restaurantId ?? food.restaurant_id ?? ''),
    name: food.foodName ?? food.name ?? '',
    image: food.imageUrl ?? food.image_url ?? food.image ?? '',
    restaurantName: food.restaurantName || 'Restaurant',
    rating: food.rating ?? 4.3,
    veg: food.veg ?? true,
    available: food.available ?? food.is_available ?? true,
  };
}

export function useMenu(restaurantId) {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const loadFoods = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const result = restaurantId == null
        ? await getFoods()
        : await getRestaurantFoods(restaurantId);
      if (!Array.isArray(result)) {
        throw new Error('The backend returned an invalid menu response.');
      }
      setFoods(result.map(mapFood));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not load menu items.';
      setLoadError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [restaurantId]);

  useEffect(() => {
    loadFoods();
  }, [loadFoods]);

  const addFood = async (food) => {
    const savedFood = mapFood(await createFoodRequest(food.restaurantId, food));
    const newFood = { ...savedFood, rating: 4.3 };
    setFoods((prev) => [...prev, newFood]);
    return newFood;
  };

  const updateFood = async (id, patch, restaurantId) => {
    const updatedFood = mapFood(await updateFoodRequest(restaurantId, id, patch));
    setFoods((prev) => prev.map((food) => (food.id === String(id) ? updatedFood : food)));
    return updatedFood;
  };

  const removeFood = async (id, restaurantId) => {
    await deleteFoodRequest(restaurantId, id);
    setFoods((prev) => prev.filter((food) => food.id !== String(id)));
  };

  return { foods, loading, loadError, reload: loadFoods, addFood, updateFood, deleteFood: removeFood };
}
