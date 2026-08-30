import { useParams, Link } from 'react-router-dom';
import { FiStar, FiClock, FiMapPin, FiArrowLeft } from 'react-icons/fi';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import { useMenu } from '../../hooks/useMenu.js';
import FoodCard from '../../components/food/FoodCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import MapView from '../../components/map/MapView.jsx';

export default function RestaurantMenu() {
  const { id } = useParams();
  const { getById } = useRestaurants();
  const { foods } = useMenu();
  const restaurant = getById(id);
  const menu = foods.filter((f) => f.restaurantId === id);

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
          <img src={restaurant.image} alt={restaurant.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-char/70 to-transparent" />
          <div className="absolute bottom-4 left-5 text-cream">
            <h1 className="font-display text-2xl font-bold">{restaurant.name}</h1>
            <p className="text-sm text-cream/80">{restaurant.cuisine}</p>
          </div>
          <span className={`absolute right-4 top-4 badge ${restaurant.open ? 'bg-basil text-white' : 'bg-char/70 text-white'}`}>
            {restaurant.open ? 'Open now' : 'Closed'}
          </span>
        </div>
        <div className="flex flex-wrap gap-5 px-5 py-4 text-sm text-char/60">
          <span className="flex items-center gap-1.5 font-semibold text-basil">
            <FiStar size={14} className="fill-basil" /> {restaurant.rating} ({restaurant.reviews} reviews)
          </span>
          <span className="flex items-center gap-1.5">
            <FiClock size={14} /> {restaurant.deliveryTime}
          </span>
          <span className="flex items-center gap-1.5">
            <FiMapPin size={14} /> {restaurant.location} · {restaurant.distanceKm} km
          </span>
          <span>{restaurant.deliveryFee ? `₹${restaurant.deliveryFee}` : 'Free'} delivery fee</span>
        </div>
      </div>

      <div className="mt-6">
        <MapView label={`${restaurant.name}'s location`} height={180} />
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
