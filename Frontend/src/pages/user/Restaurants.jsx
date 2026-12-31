import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX, FiSearch } from 'react-icons/fi';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import RestaurantCard from '../../components/restaurant/RestaurantCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { GridSkeleton } from '../../components/common/Skeleton.jsx';

export default function Restaurants() {
  const { restaurants, loading, loadError, reload } = useRestaurants();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('search') || '';
  const [cuisine, setCuisine] = useState('All');
  const [openFilters, setOpenFilters] = useState(false);

  const cuisines = useMemo(() => (
    [...new Set(restaurants.map((restaurant) => restaurant.cuisineType).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b))
  ), [restaurants]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return restaurants
    .filter((restaurant) => cuisine === 'All' || restaurant.cuisineType === cuisine)
      .filter((restaurant) => !normalizedQuery || [
        restaurant.restaurantName,
        restaurant.cuisineType,
        restaurant.restAddress,
        restaurant.description,
      ].some((value) => String(value || '').toLocaleLowerCase().includes(normalizedQuery)))
      .sort((a, b) => a.restaurantName.localeCompare(b.restaurantName));
  }, [restaurants, cuisine, query]);

  const FilterPanel = (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-char/40">Cuisine</p>
      <div className="flex flex-wrap gap-2">
        {['All', ...cuisines].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setCuisine(option)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${cuisine === option ? 'border-chili bg-chili text-white' : 'border-char/10 text-char/60 hover:border-char/30'}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );

  const setQuery = (value) => setSearchParams(value ? { search: value } : {}, { replace: true });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Restaurants</h1>
          <p className="text-sm text-char/50">
            {loading ? 'Loading restaurants…' : `${filtered.length} restaurant${filtered.length === 1 ? '' : 's'} found`}
          </p>
        </div>
        <button type="button" onClick={() => setOpenFilters(true)} className="btn-secondary lg:hidden">
          <FiFilter size={15} /> Cuisine
        </button>
      </div>

      <label className="mb-6 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-card lg:max-w-md">
        <FiSearch className="text-char/40" />
        <input
          aria-label="Search restaurants"
          placeholder="Search name, cuisine, or address"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full bg-transparent text-sm outline-none placeholder:text-char/40"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} className="text-xs font-semibold text-chili">Clear</button>
        )}
      </label>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-24 p-5">{FilterPanel}</div>
        </aside>

        {openFilters && (
          <div className="fixed inset-0 z-50 flex justify-end bg-char/40 lg:hidden">
            <div className="h-full w-80 max-w-full overflow-y-auto bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display font-bold">Cuisine</h3>
                <button type="button" onClick={() => setOpenFilters(false)} aria-label="Close cuisine filters">
                  <FiX size={20} />
                </button>
              </div>
              {FilterPanel}
              <button type="button" onClick={() => setOpenFilters(false)} className="btn-primary mt-6 w-full">
                Show {filtered.length} results
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <GridSkeleton count={6} />
        ) : loadError ? (
          <div className="card p-5 text-sm text-chili">
            <p>{loadError}</p>
            <button type="button" onClick={reload} className="mt-3 font-semibold underline">Try again</button>
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState title="No restaurants found" message="Try a different search or cuisine." />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
