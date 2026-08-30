import { Link } from 'react-router-dom';
import { FiStar, FiClock, FiMapPin } from 'react-icons/fi';
import { BiLeaf } from 'react-icons/bi';

export default function RestaurantCard({ restaurant }) {
  const r = restaurant;
  return (
    <Link
      to={`/user/restaurants/${r.id}`}
      className="card group block overflow-hidden transition hover:-translate-y-1 hover:shadow-pop"
    >
      <div className="relative h-40 overflow-hidden">
        <img src={r.image} alt={r.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className={`badge ${r.veg ? 'bg-basil-50 text-basil' : 'bg-chili-50 text-chili'}`}>
            <BiLeaf size={12} /> {r.veg ? 'Pure Veg' : 'Multi-cuisine'}
          </span>
        </div>
        {!r.open && (
          <div className="absolute inset-0 flex items-center justify-center bg-char/60">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-char">Closed now</span>
          </div>
        )}
        {r.deliveryFee === 0 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-mango px-2.5 py-1 text-xs font-bold text-char">
            Free delivery
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold leading-tight">{r.name}</h3>
          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-basil-50 px-1.5 py-0.5 text-xs font-bold text-basil">
            <FiStar size={11} className="fill-basil" /> {r.rating}
          </span>
        </div>
        <p className="mt-1 truncate text-sm text-char/50">{r.cuisine}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-char/50">
          <span className="flex items-center gap-1">
            <FiClock size={12} /> {r.deliveryTime}
          </span>
          <span className="flex items-center gap-1">
            <FiMapPin size={12} /> {r.distanceKm} km
          </span>
          <span>₹{r.priceForTwo} for two</span>
        </div>
      </div>
    </Link>
  );
}
