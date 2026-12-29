import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiArrowLeft } from 'react-icons/fi';
import { useMenu } from '../../hooks/useMenu.js';
import { useRestaurants } from '../../hooks/useRestaurants.js';
import { useCart } from '../../context/CartContext.jsx';
import FoodCard from '../../components/food/FoodCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

const ingredientsFor = (food) => ['Fresh produce', 'House spice blend', food.veg ? 'Paneer / plant protein' : 'Marinated protein', 'Herbs & aromatics'];

export default function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { foods, loading, loadError, reload } = useMenu();
  const { restaurants } = useRestaurants();
  const foodItem = foods.find((f) => f.id === id);
  const restaurant = foodItem && restaurants.find((item) => item.id === foodItem.restaurantId);
  const food = foodItem
    ? { ...foodItem, restaurantName: restaurant?.name || foodItem.restaurantName }
    : null;
  const [qty, setQty] = useState(1);

  if (loading) return <p className="py-12 text-center text-sm text-char/50">Loading dish…</p>;
  if (loadError) {
    return (
      <div className="card p-5 text-sm text-chili">
        <p>{loadError}</p>
        <button type="button" onClick={reload} className="mt-3 font-semibold underline">Try again</button>
      </div>
    );
  }
  if (!food) return <EmptyState title="Dish not found" message="This item may no longer be available." />;

  const related = foods.filter((f) => f.category === food.category && f.id !== food.id && f.available !== false).slice(0, 4);

  return (
    <div>
      <Link to="/user/food" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-char/60 hover:text-chili">
        <FiArrowLeft size={14} /> Back to food
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="card overflow-hidden">
          {food.image ? (
            <img src={food.image} alt={food.name} className="h-80 w-full object-cover lg:h-full" />
          ) : (
            <div className="flex h-80 items-center justify-center bg-char/5 font-display text-6xl font-bold text-char/25 lg:h-full">
              {food.name?.charAt(0) || '?'}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2 text-xs">
            <span className={`h-3.5 w-3.5 rounded-sm border-2 ${food.veg ? 'border-basil' : 'border-chili'} flex items-center justify-center`}>
              <span className={`h-1.5 w-1.5 rounded-full ${food.veg ? 'bg-basil' : 'bg-chili'}`} />
            </span>
            <span className="font-medium text-char/50">{food.category}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold">{food.name}</h1>
          <Link to={`/user/restaurants/${food.restaurantId}`} className="mt-1 inline-block text-sm font-medium text-chili">
            {food.restaurantName}
          </Link>
          <div className="mt-3 flex items-center gap-3">
            <span className="font-display text-2xl font-bold">₹{food.price}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-char/60">{food.description}</p>

          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-char/40">Ingredients</p>
            <div className="flex flex-wrap gap-2">
              {ingredientsFor(food).map((ing) => (
                <span key={ing} className="rounded-full bg-char/5 px-3 py-1 text-xs font-medium text-char/60">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {food.available === false ? (
            <div className="mt-8 rounded-2xl bg-char/5 p-4 text-sm font-semibold text-char/50">This item is currently unavailable.</div>
          ) : (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 rounded-full border border-char/10 px-2 py-1.5">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-8 w-8 items-center justify-center rounded-full bg-char/5">
                  <FiMinus size={13} />
                </button>
                <span className="w-5 text-center font-bold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-char/5">
                  <FiPlus size={13} />
                </button>
              </div>
              <button onClick={() => addToCart(food, qty)} className="btn-secondary flex-1">
                Add to Cart · ₹{food.price * qty}
              </button>
              <button
                onClick={() => {
                  addToCart(food, qty);
                  navigate('/user/cart');
                }}
                className="btn-primary flex-1"
              >
                Buy Now
              </button>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-4 text-lg font-bold">You might also like</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((f) => (
              <FoodCard key={f.id} food={f} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
