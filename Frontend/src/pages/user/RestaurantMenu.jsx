import { useParams, Link } from 'react-router-dom';
import { FiMapPin, FiArrowLeft } from 'react-icons/fi';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import { useMenu } from '../../hooks/useMenu.js';
import FoodCard from '../../components/food/FoodCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function RestaurantMenu() {
  const { id } = useParams();
  const { getById, loading: restaurantsLoading, loadError: restaurantError, reload: reloadRestaurants } = useRestaurants();
  const { foods, loading: foodsLoading, loadError: foodError, reload: reloadFoods } = useMenu();
  const restaurant = getById(id);
  const menu = foods.filter((f) => f.restaurantId === id);

  if (restaurantsLoading || foodsLoading) {
    return <p className="py-12 text-center text-sm text-char/50">Loading restaurant menu…</p>;
  }

  if (restaurantError || foodError) {
    return (
      <div className="card p-5 text-sm text-chili">
        <p>{restaurantError || foodError}</p>
        <button type="button" onClick={() => { reloadRestaurants(); reloadFoods(); }} className="mt-3 font-semibold underline">
          Try again
        </button>
      </div>
    );
  }

  if (!restaurant) {
    return <EmptyState title="Restaurant not found" message="It may have been removed or the link is incorrect." />;
  }

  return (
    <div>
      <Link to="/user/restaurants" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-char/60 hover:text-chili">
        <FiArrowLeft size={14} /> Back to restaurants
      </Link>

      <div className="card overflow-hidden">
        <div className="relative h-48">
          {restaurant.coverImageUrl ? (
            <img src={restaurant.coverImageUrl} alt={restaurant.restaurantName} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center bg-char/5 font-display text-5xl font-bold text-char/25">
              {restaurant.restaurantName?.charAt(0) || '?'}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-char/70 to-transparent" />
          <div className="absolute bottom-4 left-5 text-cream">
            <h1 className="font-display text-2xl font-bold">{restaurant.restaurantName}</h1>
            <p className="text-sm text-cream/80">{restaurant.cuisineType}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-5 px-5 py-4 text-sm text-char/60">
          {restaurant.restAddress && (
            <span className="flex items-center gap-1.5">
              <FiMapPin size={14} /> {restaurant.restAddress}
            </span>
          )}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-lg font-bold">Full menu ({menu.length})</h2>
        {menu.length === 0 ? (
          <EmptyState title="No items listed yet" message="This restaurant hasn't added dishes to their menu." />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {menu.map((f) => (
              <FoodCard key={f.id} food={f} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
