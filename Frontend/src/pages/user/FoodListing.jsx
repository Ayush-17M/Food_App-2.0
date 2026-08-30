import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { useMenu } from '../../hooks/useMenu.js';
import { categories } from '../../data/categories.js';
import FoodCard from '../../components/food/FoodCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { GridSkeleton } from '../../components/common/Skeleton.jsx';

export default function FoodListing() {
  const { foods } = useMenu();
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') || 'All';
  const [query, setQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return foods.filter((f) => {
      if (f.available === false) return false;
      if (activeCategory !== 'All' && f.category !== activeCategory) return false;
      if (vegOnly && !f.veg) return false;
      if (query && !f.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [foods, activeCategory, vegOnly, query]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Explore food</h1>
      <p className="mb-6 text-sm text-char/50">Craving something specific? Find it here.</p>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-card">
          <FiSearch className="text-char/40" />
          <input placeholder="Search dishes (e.g. biryani, pizza)" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm outline-none placeholder:text-char/40" />
        </div>
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm shadow-card">
          <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="h-4 w-4 accent-basil" />
          Veg only
        </label>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => setParams({})} className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${activeCategory === 'All' ? 'bg-chili text-white' : 'bg-white text-char/60'}`}>
          All
        </button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setParams({ category: c.name })} className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${activeCategory === c.name ? 'bg-chili text-white' : 'bg-white text-char/60'}`}>
            {c.emoji} {c.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <GridSkeleton count={4} />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState title="No dishes found" message="Try a different search term or category." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((f) => (
            <FoodCard key={f.id} food={f} />
          ))}
        </div>
      )}
    </div>
  );
}
