import { Link } from 'react-router-dom';
import { FiSearch, FiMapPin, FiArrowRight, FiStar } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import { useMenu } from '../../hooks/useMenu.js';
import { useOrders } from '../../hooks/useOrders.js';
import { categories } from '../../data/categories.js';
import RestaurantCard from '../../components/restaurant/RestaurantCard.jsx';
import FoodCard from '../../components/food/FoodCard.jsx';

export default function Home() {
  const { user } = useAuth();
  const { restaurants } = useRestaurants();
  const { foods } = useMenu();
  const { orders } = useOrders();

  const topRated = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const popular = restaurants.slice(0, 3);
  const recentFoodNames = new Set(orders.slice(0, 2).flatMap((o) => o.items.map((i) => i.name)));
  const recentlyOrdered = foods.filter((f) => recentFoodNames.has(f.name)).slice(0, 4);

  return (
    <div className="space-y-12">
      <section className="card relative overflow-hidden bg-char p-8 lg:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-chili/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-mango/10 blur-3xl" />
        <div className="relative z-10 max-w-xl">
          <p className="section-eyebrow text-mango">Hey {user?.name?.split(' ')[0] || 'there'} 👋</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-cream lg:text-4xl">What are you craving today?</h1>
          <p className="mt-3 text-sm text-cream/60">Search 200+ restaurants near you and get it delivered in under 30 minutes.</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/user/food" className="flex flex-1 items-center gap-3 rounded-full bg-white px-4 py-3">
              <FiSearch className="text-char/40" />
              <span className="text-sm text-char/40">Search for restaurants or dishes</span>
            </Link>
            <button className="flex items-center justify-center gap-2 rounded-full border border-cream/20 px-4 py-3 text-sm font-semibold text-cream">
              <FiMapPin className="text-mango" /> Patna, Bihar
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Browse by category</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/user/food?category=${encodeURIComponent(c.name)}`}
              className="flex min-w-[92px] flex-col items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-card transition hover:-translate-y-1"
            >
              <span className="text-2xl">{c.emoji}</span>
              <span className="whitespace-nowrap text-xs font-semibold">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {recentlyOrdered.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Recently ordered</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyOrdered.map((f) => (
              <FoodCard key={f.id} food={f} />
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Popular restaurants near you</h2>
          <Link to="/user/restaurants" className="flex items-center gap-1 text-sm font-semibold text-chili">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <FiStar className="text-mango" />
          <h2 className="text-lg font-bold">Top rated this week</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topRated.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
