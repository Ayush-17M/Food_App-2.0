import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  createFood as createFoodRequest,
  deleteFood as deleteFoodRequest,
  getFoods,
  updateFood as updateFoodRequest,
} from '../utils/api.js';

function mapFood(food) {
  return {
    ...food,
    id: String(food.id),
    restaurantId: String(food.restaurantId),
    name: food.foodName ?? food.name ?? '',
    image: food.imageUrl ?? food.image_url ?? food.image ?? '',
    restaurantName: food.restaurantName || 'Restaurant',
    rating: food.rating ?? 4.3,
    veg: food.veg ?? true,
    available: food.available ?? food.is_available ?? true,
  };
}

export function useMenu() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFoods = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getFoods();
      setFoods(Array.isArray(result) ? result.map(mapFood) : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not load menu items.');
    } finally {
      setLoading(false);
    }
  }, []);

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

  return { foods, loading, addFood, updateFood, deleteFood: removeFood };
}
