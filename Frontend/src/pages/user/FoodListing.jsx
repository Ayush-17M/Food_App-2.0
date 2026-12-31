import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { useMenu } from '../../hooks/useMenu.js';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import FoodCard from '../../components/food/FoodCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { GridSkeleton } from '../../components/common/Skeleton.jsx';

export default function FoodListing() {
  const { foods, loading, loadError, reload } = useMenu();
  const { restaurants } = useRestaurants();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('search') || '';
  const [vegOnly, setVegOnly] = useState(false);

  const foodsWithRestaurantNames = useMemo(() => {
    const namesById = new Map(restaurants.map((restaurant) => [restaurant.id, restaurant.restaurantName]));
    return foods.map((food) => ({
      ...food,
      restaurantName: namesById.get(String(food.restaurantId)) || food.restaurantName,
    }));
  }, [foods, restaurants]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return foodsWithRestaurantNames.filter((food) => {
      if (vegOnly && !food.veg) return false;
      if (normalizedQuery && ![
        food.name,
        food.category,
        food.description,
        food.restaurantName,
      ].some((value) => String(value || '').toLocaleLowerCase().includes(normalizedQuery))) return false;
      return true;
    });
  }, [foodsWithRestaurantNames, vegOnly, query]);

  const setQuery = (value) => setSearchParams(value ? { search: value } : {}, { replace: true });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Explore food</h1>
      <p className="mb-6 text-sm text-char/50">Search dishes, categories, or the restaurant serving them.</p>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-card">
          <FiSearch className="text-char/40" />
          <input
            aria-label="Search dishes and restaurants"
            placeholder="Search dish or restaurant"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent text-sm outline-none placeholder:text-char/40"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="text-xs font-semibold text-chili">Clear</button>
          )}
        </label>
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm shadow-card">
          <input type="checkbox" checked={vegOnly} onChange={(event) => setVegOnly(event.target.checked)} className="h-4 w-4 accent-basil" />
          Veg only
        </label>
      </div>

      {loading ? (
        <GridSkeleton count={4} />
      ) : loadError ? (
        <div className="card p-5 text-sm text-chili">
          <p>{loadError}</p>
          <button type="button" onClick={reload} className="mt-3 font-semibold underline">Try again</button>
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState title="No dishes found" message="Try a different dish, category, or restaurant name." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      )}
    </div>
  );
}
