import { Link } from 'react-router-dom';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { useCart } from '../../context/CartContext.jsx';

export default function FoodCard({ food }) {
  const { items, addToCart, updateQuantity } = useCart();
  const inCart = items.find((i) => i.id === food.id);

  return (
    <div className="card group overflow-hidden transition hover:shadow-pop">
      <Link to={`/user/food/${food.id}`} className="block h-36 overflow-hidden">
        {food.image ? (
          <img src={food.image} alt={food.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        ) : (
          <div className="flex h-full items-center justify-center bg-char/5 font-display text-4xl font-bold text-char/25">
            {food.name?.charAt(0) || '?'}
          </div>
        )}
      </Link>
      <div className="p-4">
        <div className="flex items-center gap-1.5 text-xs">
          <span className={`h-3 w-3 rounded-sm border-2 ${food.veg ? 'border-basil' : 'border-chili'} flex items-center justify-center`}>
            <span className={`h-1.5 w-1.5 rounded-full ${food.veg ? 'bg-basil' : 'bg-chili'}`} />
          </span>
          <span className="text-char/40">{food.category}</span>
          {food.available === false && <span className="ml-auto rounded-full bg-char/5 px-2 py-0.5 text-[10px] font-semibold text-char/40">Sold out</span>}
        </div>
        <Link to={`/user/food/${food.id}`}>
          <h3 className="mt-1 font-display font-semibold leading-tight hover:text-chili">{food.name}</h3>
        </Link>
        <p className="mt-0.5 text-xs text-char/45">{food.restaurantName}</p>
        <p className="mt-1.5 line-clamp-2 text-xs text-char/50">{food.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold">₹{food.price}</span>
          </div>

          {food.available === false ? (
            <span className="rounded-full bg-char/5 px-3 py-1.5 text-xs font-bold text-char/30">Unavailable</span>
          ) : inCart ? (
            <div className="flex items-center gap-2 rounded-full bg-chili px-1 py-1">
              <button onClick={() => updateQuantity(food.id, inCart.quantity - 1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white">
                <FiMinus size={12} />
              </button>
              <span className="w-4 text-center text-sm font-bold text-white">{inCart.quantity}</span>
              <button onClick={() => updateQuantity(food.id, inCart.quantity + 1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white">
                <FiPlus size={12} />
              </button>
            </div>
          ) : (
            <button onClick={() => addToCart(food, 1)} className="rounded-full bg-chili-50 px-3 py-1.5 text-xs font-bold text-chili transition hover:bg-chili hover:text-white">
              ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
