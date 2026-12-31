import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiSearch, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import { useMenu } from '../../hooks/useMenu.js';
import RestaurantCard from '../../components/restaurant/RestaurantCard.jsx';
import FoodCard from '../../components/food/FoodCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { GridSkeleton } from '../../components/common/Skeleton.jsx';

const matches = (values, query) => values.some((value) => (
  String(value || '').toLocaleLowerCase().includes(query)
));

export default function Home() {
  const { user } = useAuth();
  const { restaurants, loading: restaurantsLoading, loadError: restaurantError, reload: reloadRestaurants } = useRestaurants();
  const { foods, loading: foodsLoading, loadError: foodError, reload: reloadFoods } = useMenu();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('search') || '';
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const foodWithRestaurants = useMemo(() => {
    const namesById = new Map(restaurants.map((restaurant) => [restaurant.id, restaurant.restaurantName]));
    return foods.map((food) => ({
      ...food,
      restaurantName: namesById.get(String(food.restaurantId)) || food.restaurantName,
    }));
  }, [foods, restaurants]);

  const matchingRestaurants = useMemo(() => restaurants.filter((restaurant) => (
    !normalizedQuery || matches(
      [restaurant.restaurantName, restaurant.cuisineType, restaurant.restAddress, restaurant.description],
      normalizedQuery,
    )
  )), [restaurants, normalizedQuery]);

  const matchingFoods = useMemo(() => foodWithRestaurants.filter((food) => (
    !normalizedQuery || matches(
      [food.name, food.category, food.description, food.restaurantName],
      normalizedQuery,
    )
  )), [foodWithRestaurants, normalizedQuery]);

  const hasDishMatch = normalizedQuery.length > 0 && !foodsLoading && foodWithRestaurants.some((food) => (
    matches([food.name, food.category, food.description], normalizedQuery)
  ));
  const showRestaurants = !normalizedQuery || (!foodsLoading && !hasDishMatch);

  const updateSearch = (value) => {
    setSearchParams(value ? { search: value } : {}, { replace: true });
  };

  return (
    <div className="space-y-12">
      <section className="card relative overflow-hidden bg-char p-8 lg:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-chili/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-mango/10 blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <p className="section-eyebrow text-mango">Hey {user?.name?.split(' ')[0] || 'there'} 👋</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-cream lg:text-4xl">What are you craving today?</h1>
          <p className="mt-3 text-sm text-cream/60">Search restaurants, cuisines, dishes, or the restaurant that makes them.</p>

          <label className="mt-6 flex items-center gap-3 rounded-full bg-white px-4 py-3">
            <FiSearch className="shrink-0 text-char/40" />
            <input
              aria-label="Search restaurants and dishes"
              placeholder="Try a restaurant, biryani, pizza..."
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
              className="w-full bg-transparent text-sm text-char outline-none placeholder:text-char/40"
            />
            {query && (
              <button type="button" onClick={() => updateSearch('')} className="text-xs font-semibold text-chili">
                Clear
              </button>
            )}
          </label>
          <div className="mt-4 flex items-center gap-2 text-xs text-cream/55">
            <FiMapPin className="text-mango" /> Showing restaurants and dishes available in the menu
          </div>
        </div>
      </section>

      {showRestaurants && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">{normalizedQuery ? 'Matching restaurants' : 'All restaurants'}</h2>
              {!restaurantsLoading && !restaurantError && (
                <p className="mt-1 text-sm text-char/50">{matchingRestaurants.length} restaurant{matchingRestaurants.length === 1 ? '' : 's'}</p>
              )}
            </div>
            <Link to={`/user/restaurants${query ? `?search=${encodeURIComponent(query)}` : ''}`} className="flex items-center gap-1 text-sm font-semibold text-chili">
              View all <FiArrowRight size={14} />
            </Link>
          </div>
          {restaurantsLoading ? (
            <GridSkeleton count={3} />
          ) : restaurantError ? (
            <div className="card p-5 text-sm text-chili">
              <p>{restaurantError}</p>
              <button type="button" onClick={reloadRestaurants} className="mt-3 font-semibold underline">Try again</button>
            </div>
          ) : matchingRestaurants.length === 0 ? (
            <EmptyState title="No restaurants found" message="Try another restaurant name, cuisine, or address." />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {matchingRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </section>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">{normalizedQuery ? 'Matching dishes' : 'All dishes'}</h2>
            {!foodsLoading && !foodError && (
              <p className="mt-1 text-sm text-char/50">{matchingFoods.length} dish{matchingFoods.length === 1 ? '' : 'es'}</p>
            )}
          </div>
          <Link to={`/user/food${query ? `?search=${encodeURIComponent(query)}` : ''}`} className="flex items-center gap-1 text-sm font-semibold text-chili">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        {foodsLoading ? (
          <GridSkeleton count={4} />
        ) : foodError ? (
          <div className="card p-5 text-sm text-chili">
            <p>{foodError}</p>
            <button type="button" onClick={reloadFoods} className="mt-3 font-semibold underline">Try again</button>
          </div>
        ) : matchingFoods.length === 0 ? (
          <EmptyState title="No dishes found" message="Try another dish name, category, or restaurant." />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {matchingFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
