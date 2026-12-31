import { Link } from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';

export default function RestaurantCard({ restaurant }) {
  const r = restaurant;
  return (
    <Link
      to={`/user/restaurants/${r.id}`}
      className="card group block overflow-hidden transition hover:-translate-y-1 hover:shadow-pop"
    >
      <div className="relative h-40 overflow-hidden">
        {r.coverImageUrl ? (
          <img src={r.coverImageUrl} alt={r.restaurantName} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        ) : (
          <div className="flex h-full items-center justify-center bg-char/5 font-display text-4xl font-bold text-char/25">
            {r.restaurantName?.charAt(0) || '?'}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold leading-tight">{r.restaurantName}</h3>
        <p className="mt-1 truncate text-sm text-char/50">{r.cuisineType || 'Cuisine not specified'}</p>
        {r.restAddress && (
          <p className="mt-3 flex items-start gap-1.5 text-xs text-char/50">
            <FiMapPin size={13} className="mt-0.5 shrink-0" />
            <span className="line-clamp-2">{r.restAddress}</span>
          </p>
        )}
      </div>
    </Link>
  );
}
