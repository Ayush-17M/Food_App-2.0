import { useEffect, useMemo, useState } from 'react';
import { FiFilter, FiX, FiSearch } from 'react-icons/fi';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import RestaurantCard from '../../components/restaurant/RestaurantCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { GridSkeleton } from '../../components/common/Skeleton.jsx';

const cuisines = ['All', 'North Indian', 'Chinese', 'Healthy', 'Pizza', 'Biryani', 'South Indian'];
const sorts = [
  { id: 'rating', label: 'Rating' },
  { id: 'deliveryTime', label: 'Delivery Time' },
  { id: 'distanceKm', label: 'Distance' },
  { id: 'priceForTwo', label: 'Price' },
];

export default function Restaurants() {
  const { restaurants } = useRestaurants();
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [cuisine, setCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [openFilters, setOpenFilters] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = restaurants.filter((r) => (vegOnly ? r.veg : true));
    if (cuisine !== 'All') list = list.filter((r) => r.cuisine.includes(cuisine));
    if (query) list = list.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()) || r.cuisine.toLowerCase().includes(query.toLowerCase()));
    list = [...list].sort((a, b) => (sortBy === 'rating' ? b.rating - a.rating : a[sortBy] - b[sortBy]));
    return list;
  }, [restaurants, vegOnly, cuisine, sortBy, query]);

  const FilterPanel = (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-char/40">Diet</p>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="h-4 w-4 accent-chili" />
          Pure veg only
        </label>
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-char/40">Cuisine</p>
        <div className="flex flex-wrap gap-2">
          {cuisines.map((c) => (
            <button key={c} onClick={() => setCuisine(c)} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${cuisine === c ? 'border-chili bg-chili text-white' : 'border-char/10 text-char/60 hover:border-char/30'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-char/40">Sort by</p>
        <div className="flex flex-col gap-2">
          {sorts.map((s) => (
            <label key={s.id} className="flex items-center gap-2 text-sm">
              <input type="radio" name="sort" checked={sortBy === s.id} onChange={() => setSortBy(s.id)} className="h-4 w-4 accent-chili" />
              {s.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Restaurants near you</h1>
          <p className="text-sm text-char/50">{filtered.length} places delivering to Patna, Bihar</p>
        </div>
        <button onClick={() => setOpenFilters(true)} className="btn-secondary lg:hidden">
          <FiFilter size={15} /> Filters
        </button>
      </div>

      <div className="mb-6 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-card lg:max-w-md">
        <FiSearch className="text-char/40" />
        <input placeholder="Search restaurants or cuisine" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm outline-none placeholder:text-char/40" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-24 p-5">{FilterPanel}</div>
        </aside>

        {openFilters && (
          <div className="fixed inset-0 z-50 flex justify-end bg-char/40 lg:hidden">
            <div className="h-full w-80 max-w-full overflow-y-auto bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display font-bold">Filters</h3>
                <button onClick={() => setOpenFilters(false)}>
                  <FiX size={20} />
                </button>
              </div>
              {FilterPanel}
              <button onClick={() => setOpenFilters(false)} className="btn-primary mt-6 w-full">
                Show {filtered.length} results
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <GridSkeleton count={6} />
        ) : filtered.length === 0 ? (
          <EmptyState title="No restaurants match your filters" message="Try loosening a filter or two." />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
