import { NavLink } from 'react-router-dom';
import { FiHome, FiSearch, FiShoppingBag, FiClipboard, FiUser } from 'react-icons/fi';
import { useCart } from '../../context/CartContext.jsx';

const items = [
  { to: '/user/dashboard', label: 'Home', icon: FiHome },
  { to: '/user/food', label: 'Search', icon: FiSearch },
  { to: '/user/cart', label: 'Cart', icon: FiShoppingBag },
  { to: '/user/orders', label: 'Orders', icon: FiClipboard },
  { to: '/user/profile', label: 'Profile', icon: FiUser },
];

// Bottom tab bar shown only on small screens, per the spec's "bottom
// navigation where appropriate" requirement for the customer app.
export default function MobileBottomNav() {
  const { itemCount } = useCart();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-char/10 bg-white py-2 shadow-[0_-4px_16px_-8px_rgba(0,0,0,0.15)] sm:hidden">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `relative flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium ${isActive ? 'text-chili' : 'text-char/50'}`
          }
        >
          <item.icon size={18} />
          {item.label}
          {item.to === '/user/cart' && itemCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-chili text-[9px] font-bold text-white">
              {itemCount}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
